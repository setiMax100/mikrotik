import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Wallet, WalletType } from './wallet.entity';
import { WalletMutation, MutationType } from './wallet-mutation.entity';
import { Withdrawal, WithdrawalStatus } from './withdrawal.entity';
import { User, UserRole } from '../users/user.entity';

@Injectable()
export class WalletsService {
  constructor(
    @InjectRepository(Wallet)
    private walletsRepository: Repository<Wallet>,
    @InjectRepository(WalletMutation)
    private mutationsRepository: Repository<WalletMutation>,
    @InjectRepository(Withdrawal)
    private withdrawalsRepository: Repository<Withdrawal>,
    private dataSource: DataSource,
  ) {}

  async getOrCreateWallet(userId: string, type: WalletType): Promise<Wallet> {
    let wallet = await this.walletsRepository.findOne({
      where: { userId, type },
    });
    if (!wallet) {
      wallet = this.walletsRepository.create({ userId, type, balance: 0 });
      await this.walletsRepository.save(wallet);
    }
    return wallet;
  }

  async getWallet(userId: string, type: WalletType = WalletType.PRIMARY): Promise<Wallet> {
    const wallet = await this.walletsRepository.findOne({
      where: { userId, type },
    });
    if (!wallet) {
      throw new NotFoundException('Wallet tidak ditemukan');
    }
    return wallet;
  }

  async getPrimaryWallet(userId: string): Promise<Wallet> {
    return this.getWallet(userId, WalletType.PRIMARY);
  }

  async getReferralWallet(userId: string): Promise<Wallet> {
    return this.getWallet(userId, WalletType.REFERRAL);
  }

  async addBalance(walletId: string, amount: number, description: string, transactionId?: string) {
    return this.dataSource.transaction(async (manager) => {
      const wallet = await manager.findOne(Wallet, { where: { id: walletId } });
      if (!wallet) throw new NotFoundException('Wallet tidak ditemukan');

      wallet.balance += amount;
      await manager.save(wallet);

      const mutation = manager.create(WalletMutation);
      mutation.walletId = walletId;
      mutation.amount = amount;
      mutation.type = MutationType.CREDIT;
      mutation.description = description;
      if (transactionId) mutation.transactionId = transactionId;
      await manager.save(mutation);

      return wallet;
    });
  }

  async subtractBalance(walletId: string, amount: number, description: string, transactionId?: string) {
    return this.dataSource.transaction(async (manager) => {
      const wallet = await manager.findOne(Wallet, { where: { id: walletId } });
      if (!wallet) throw new NotFoundException('Wallet tidak ditemukan');

      if (wallet.balance < amount) {
        throw new BadRequestException('Saldo tidak mencukupi');
      }

      wallet.balance -= amount;
      await manager.save(wallet);

      const mutation = manager.create(WalletMutation);
      mutation.walletId = walletId;
      mutation.amount = -amount;
      mutation.type = MutationType.DEBIT;
      mutation.description = description;
      if (transactionId) mutation.transactionId = transactionId;
      await manager.save(mutation);

      return wallet;
    });
  }

  async createWithdrawal(userId: string, amount: number, walletType: WalletType, account: {
    number: string;
    name: string;
    bank: string;
  }): Promise<Withdrawal> {
    return this.dataSource.transaction(async (manager) => {
      const wallet = await manager.findOne(Wallet, { where: { userId, type: walletType } });
      if (!wallet) throw new NotFoundException('Wallet tidak ditemukan');

      if (wallet.balance < amount) {
        throw new BadRequestException('Saldo tidak mencukupi');
      }

      if (walletType === WalletType.REFERRAL && amount < 50000) {
        throw new BadRequestException('Minimum penarikan saldo referral adalah Rp 50.000');
      }

      wallet.balance -= amount;
      await manager.save(wallet);

      const mutation = manager.create(WalletMutation);
      mutation.walletId = wallet.id;
      mutation.amount = -amount;
      mutation.type = MutationType.DEBIT;
      mutation.description = `Withdrawal ke ${account.bank}`;
      await manager.save(mutation);

      const withdrawal = manager.create(Withdrawal);
      withdrawal.amount = amount;
      withdrawal.accountNumber = account.number;
      withdrawal.accountName = account.name;
      withdrawal.bankName = account.bank;
      withdrawal.status = WithdrawalStatus.PENDING;
      withdrawal.walletId = wallet.id;
      return manager.save(withdrawal);
    });
  }

  async processWithdrawal(id: string, status: 'approved' | 'rejected') {
    const withdrawal = await this.withdrawalsRepository.findOne({
      where: { id },
    });
    if (!withdrawal) throw new NotFoundException('Withdrawal tidak ditemukan');

    withdrawal.status = status === 'approved'
      ? WithdrawalStatus.APPROVED
      : WithdrawalStatus.REJECTED;
    withdrawal.processedAt = new Date();
    return this.withdrawalsRepository.save(withdrawal);
  }

  async getMutations(userId: string, walletType: WalletType, page = 1, limit = 20) {
    const wallet = await this.getWallet(userId, walletType);
    const mutations = await this.mutationsRepository.find({
      where: { walletId: wallet.id },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return {
      mutations,
      balance: wallet.balance,
    };
  }

  async getWithdrawals(walletId: string) {
    return this.withdrawalsRepository.find({
      where: { walletId },
      order: { createdAt: 'DESC' },
    });
  }

  async distributeCommission(
    amount: number,
    voucherRouterId: string,
    transactionId: string,
    uplineId?: string,
  ) {
    return this.dataSource.transaction(async (manager) => {
      // ponytail: hardcoded 94/4/1/1 as per PRD; make configurable when admin settings implemented
      const percentages = {
        owner: 94,
        admin: 4,
        vendor: 1,
        referral: 1,
      };

      const ownerAmount = (amount * percentages.owner) / 100;
      const adminAmount = (amount * percentages.admin) / 100;
      const vendorAmount = (amount * percentages.vendor) / 100;
      const referralAmount = (amount * percentages.referral) / 100;

      // Find router owner - use raw query to avoid entity type issues
      const routerResult = await manager.query(
        'SELECT owner_id FROM routers WHERE id = $1',
        [voucherRouterId],
      );
      if (!routerResult || routerResult.length === 0) {
        throw new NotFoundException('Router tidak ditemukan');
      }
      const ownerId = routerResult[0].owner_id;

      const routerOwner = await manager.findOne(User, {
        where: { id: ownerId },
      });
      if (!routerOwner) throw new NotFoundException('Owner tidak ditemukan');

      // Get or create wallets
      let ownerWallet = await manager.findOne(Wallet, { where: { userId: routerOwner.id, type: WalletType.PRIMARY } });
      if (!ownerWallet) {
        ownerWallet = manager.create(Wallet);
        ownerWallet.userId = routerOwner.id;
        ownerWallet.type = WalletType.PRIMARY;
        ownerWallet.balance = 0;
        await manager.save(ownerWallet);
      }

      await this.addBalance(ownerWallet.id, ownerAmount, `Komisi ${percentages.owner}% dari ${transactionId}`, transactionId);

      // Find admin user
      const adminUser = await manager.findOne(User, { where: { role: UserRole.SUPERADMIN } });
      if (adminUser) {
        let adminWallet = await manager.findOne(Wallet, { where: { userId: adminUser.id, type: WalletType.PRIMARY } });
        if (!adminWallet) {
          adminWallet = manager.create(Wallet);
          adminWallet.userId = adminUser.id;
          adminWallet.type = WalletType.PRIMARY;
          adminWallet.balance = 0;
          await manager.save(adminWallet);
        }
        await this.addBalance(adminWallet.id, adminAmount, `Komisi Admin ${percentages.admin}% dari ${transactionId}`, transactionId);
        await this.addBalance(adminWallet.id, vendorAmount, `Komisi Vendor ${percentages.vendor}% dari ${transactionId}`, transactionId);

        // Referral commission
        if (uplineId && referralAmount > 0) {
          const upline = await manager.findOne(User, { where: { id: uplineId } });
          if (upline) {
            let uplineWallet = await manager.findOne(Wallet, { where: { userId: upline.id, type: WalletType.REFERRAL } });
            if (!uplineWallet) {
              uplineWallet = manager.create(Wallet);
              uplineWallet.userId = upline.id;
              uplineWallet.type = WalletType.REFERRAL;
              uplineWallet.balance = 0;
              await manager.save(uplineWallet);
            }
            await this.addBalance(uplineWallet.id, referralAmount, `Komisi Referral ${percentages.referral}% dari ${transactionId}`, transactionId);
          } else {
            await this.addBalance(adminWallet.id, referralAmount, `Komisi Referral fallback dari ${transactionId}`, transactionId);
          }
        } else {
          await this.addBalance(adminWallet.id, referralAmount, `Komisi Referral fallback dari ${transactionId}`, transactionId);
        }
      }
    });
  }
}
