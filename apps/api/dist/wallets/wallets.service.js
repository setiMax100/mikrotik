"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const wallet_entity_1 = require("./wallet.entity");
const wallet_mutation_entity_1 = require("./wallet-mutation.entity");
const withdrawal_entity_1 = require("./withdrawal.entity");
const user_entity_1 = require("../users/user.entity");
let WalletsService = class WalletsService {
    constructor(walletsRepository, mutationsRepository, withdrawalsRepository, dataSource) {
        this.walletsRepository = walletsRepository;
        this.mutationsRepository = mutationsRepository;
        this.withdrawalsRepository = withdrawalsRepository;
        this.dataSource = dataSource;
    }
    async getOrCreateWallet(userId, type) {
        let wallet = await this.walletsRepository.findOne({
            where: { userId, type },
        });
        if (!wallet) {
            wallet = this.walletsRepository.create({ userId, type, balance: 0 });
            await this.walletsRepository.save(wallet);
        }
        return wallet;
    }
    async getWallet(userId, type = wallet_entity_1.WalletType.PRIMARY) {
        const wallet = await this.walletsRepository.findOne({
            where: { userId, type },
        });
        if (!wallet) {
            throw new common_1.NotFoundException('Wallet tidak ditemukan');
        }
        return wallet;
    }
    async getPrimaryWallet(userId) {
        return this.getWallet(userId, wallet_entity_1.WalletType.PRIMARY);
    }
    async getReferralWallet(userId) {
        return this.getWallet(userId, wallet_entity_1.WalletType.REFERRAL);
    }
    async addBalance(walletId, amount, description, transactionId) {
        return this.dataSource.transaction(async (manager) => {
            const wallet = await manager.findOne(wallet_entity_1.Wallet, { where: { id: walletId } });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet tidak ditemukan');
            wallet.balance += amount;
            await manager.save(wallet);
            const mutation = manager.create(wallet_mutation_entity_1.WalletMutation);
            mutation.walletId = walletId;
            mutation.amount = amount;
            mutation.type = wallet_mutation_entity_1.MutationType.CREDIT;
            mutation.description = description;
            if (transactionId)
                mutation.transactionId = transactionId;
            await manager.save(mutation);
            return wallet;
        });
    }
    async subtractBalance(walletId, amount, description, transactionId) {
        return this.dataSource.transaction(async (manager) => {
            const wallet = await manager.findOne(wallet_entity_1.Wallet, { where: { id: walletId } });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet tidak ditemukan');
            if (wallet.balance < amount) {
                throw new common_1.BadRequestException('Saldo tidak mencukupi');
            }
            wallet.balance -= amount;
            await manager.save(wallet);
            const mutation = manager.create(wallet_mutation_entity_1.WalletMutation);
            mutation.walletId = walletId;
            mutation.amount = -amount;
            mutation.type = wallet_mutation_entity_1.MutationType.DEBIT;
            mutation.description = description;
            if (transactionId)
                mutation.transactionId = transactionId;
            await manager.save(mutation);
            return wallet;
        });
    }
    async createWithdrawal(userId, amount, walletType, account) {
        return this.dataSource.transaction(async (manager) => {
            const wallet = await manager.findOne(wallet_entity_1.Wallet, { where: { userId, type: walletType } });
            if (!wallet)
                throw new common_1.NotFoundException('Wallet tidak ditemukan');
            if (wallet.balance < amount) {
                throw new common_1.BadRequestException('Saldo tidak mencukupi');
            }
            if (walletType === wallet_entity_1.WalletType.REFERRAL && amount < 50000) {
                throw new common_1.BadRequestException('Minimum penarikan saldo referral adalah Rp 50.000');
            }
            wallet.balance -= amount;
            await manager.save(wallet);
            const mutation = manager.create(wallet_mutation_entity_1.WalletMutation);
            mutation.walletId = wallet.id;
            mutation.amount = -amount;
            mutation.type = wallet_mutation_entity_1.MutationType.DEBIT;
            mutation.description = `Withdrawal ke ${account.bank}`;
            await manager.save(mutation);
            const withdrawal = manager.create(withdrawal_entity_1.Withdrawal);
            withdrawal.amount = amount;
            withdrawal.accountNumber = account.number;
            withdrawal.accountName = account.name;
            withdrawal.bankName = account.bank;
            withdrawal.status = withdrawal_entity_1.WithdrawalStatus.PENDING;
            withdrawal.walletId = wallet.id;
            return manager.save(withdrawal);
        });
    }
    async processWithdrawal(id, status) {
        const withdrawal = await this.withdrawalsRepository.findOne({
            where: { id },
        });
        if (!withdrawal)
            throw new common_1.NotFoundException('Withdrawal tidak ditemukan');
        withdrawal.status = status === 'approved'
            ? withdrawal_entity_1.WithdrawalStatus.APPROVED
            : withdrawal_entity_1.WithdrawalStatus.REJECTED;
        withdrawal.processedAt = new Date();
        return this.withdrawalsRepository.save(withdrawal);
    }
    async getMutations(userId, walletType, page = 1, limit = 20) {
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
    async getWithdrawals(walletId) {
        return this.withdrawalsRepository.find({
            where: { walletId },
            order: { createdAt: 'DESC' },
        });
    }
    async distributeCommission(amount, voucherRouterId, transactionId, uplineId) {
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
            const routerResult = await manager.query('SELECT owner_id FROM routers WHERE id = $1', [voucherRouterId]);
            if (!routerResult || routerResult.length === 0) {
                throw new common_1.NotFoundException('Router tidak ditemukan');
            }
            const ownerId = routerResult[0].owner_id;
            const routerOwner = await manager.findOne(user_entity_1.User, {
                where: { id: ownerId },
            });
            if (!routerOwner)
                throw new common_1.NotFoundException('Owner tidak ditemukan');
            // Get or create wallets
            let ownerWallet = await manager.findOne(wallet_entity_1.Wallet, { where: { userId: routerOwner.id, type: wallet_entity_1.WalletType.PRIMARY } });
            if (!ownerWallet) {
                ownerWallet = manager.create(wallet_entity_1.Wallet);
                ownerWallet.userId = routerOwner.id;
                ownerWallet.type = wallet_entity_1.WalletType.PRIMARY;
                ownerWallet.balance = 0;
                await manager.save(ownerWallet);
            }
            await this.addBalance(ownerWallet.id, ownerAmount, `Komisi ${percentages.owner}% dari ${transactionId}`, transactionId);
            // Find admin user
            const adminUser = await manager.findOne(user_entity_1.User, { where: { role: user_entity_1.UserRole.SUPERADMIN } });
            if (adminUser) {
                let adminWallet = await manager.findOne(wallet_entity_1.Wallet, { where: { userId: adminUser.id, type: wallet_entity_1.WalletType.PRIMARY } });
                if (!adminWallet) {
                    adminWallet = manager.create(wallet_entity_1.Wallet);
                    adminWallet.userId = adminUser.id;
                    adminWallet.type = wallet_entity_1.WalletType.PRIMARY;
                    adminWallet.balance = 0;
                    await manager.save(adminWallet);
                }
                await this.addBalance(adminWallet.id, adminAmount, `Komisi Admin ${percentages.admin}% dari ${transactionId}`, transactionId);
                await this.addBalance(adminWallet.id, vendorAmount, `Komisi Vendor ${percentages.vendor}% dari ${transactionId}`, transactionId);
                // Referral commission
                if (uplineId && referralAmount > 0) {
                    const upline = await manager.findOne(user_entity_1.User, { where: { id: uplineId } });
                    if (upline) {
                        let uplineWallet = await manager.findOne(wallet_entity_1.Wallet, { where: { userId: upline.id, type: wallet_entity_1.WalletType.REFERRAL } });
                        if (!uplineWallet) {
                            uplineWallet = manager.create(wallet_entity_1.Wallet);
                            uplineWallet.userId = upline.id;
                            uplineWallet.type = wallet_entity_1.WalletType.REFERRAL;
                            uplineWallet.balance = 0;
                            await manager.save(uplineWallet);
                        }
                        await this.addBalance(uplineWallet.id, referralAmount, `Komisi Referral ${percentages.referral}% dari ${transactionId}`, transactionId);
                    }
                    else {
                        await this.addBalance(adminWallet.id, referralAmount, `Komisi Referral fallback dari ${transactionId}`, transactionId);
                    }
                }
                else {
                    await this.addBalance(adminWallet.id, referralAmount, `Komisi Referral fallback dari ${transactionId}`, transactionId);
                }
            }
        });
    }
};
exports.WalletsService = WalletsService;
exports.WalletsService = WalletsService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(wallet_entity_1.Wallet)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(wallet_mutation_entity_1.WalletMutation)),
    tslib_1.__param(2, (0, typeorm_1.InjectRepository)(withdrawal_entity_1.Withdrawal)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], WalletsService);
//# sourceMappingURL=wallets.service.js.map