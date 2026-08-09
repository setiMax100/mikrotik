import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction, TransactionStatus } from './transaction.entity';
import { Voucher, VoucherStatus } from '../vouchers/voucher.entity';
import { WalletsService } from '../wallets/wallets.service';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
    @InjectRepository(Voucher)
    private vouchersRepository: Repository<Voucher>,
    private walletsService: WalletsService,
  ) {}

  async create(amount: number, routerId: string, packageId: string) {
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999999)).padStart(6, '0')}`;

    const tx = this.transactionsRepository.create({
      invoiceNumber,
      amount,
      paymentMethod: 'qris',
      status: TransactionStatus.PENDING,
    });
    const saved = await this.transactionsRepository.save(tx);

    // TODO: Generate QRIS and return QR code URL
    saved.qrCodeUrl = `https://api.midtrans.com/v2/charge/${invoiceNumber}/qris`;

    return saved;
  }

  async updateStatus(id: string, status: TransactionStatus) {
    const tx = await this.transactionsRepository.findOne({ where: { id } });
    if (!tx) throw new NotFoundException('Transaksi tidak ditemukan');

    tx.status = status;
    if (status === TransactionStatus.SUCCESS) {
      tx.paidAt = new Date();
    }
    return this.transactionsRepository.save(tx);
  }

  async getQRISRedirect(id: string): Promise<string> {
    const tx = await this.findOne(id);
    return tx.qrCodeUrl || '';
  }

  async findOne(id: string) {
    const tx = await this.transactionsRepository.findOne({
      where: { id },
      relations: ['voucher'],
    });
    if (!tx) throw new NotFoundException('Transaksi tidak ditemukan');
    return tx;
  }

  async findAll(page = 1, limit = 20) {
    const [transactions, total] = await this.transactionsRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      relations: ['voucher'],
      order: { createdAt: 'DESC' },
    });
    return { transactions, total };
  }

  async findByRouter(routerId: string, page = 1, limit = 20) {
    const txs = await this.transactionsRepository
      .createQueryBuilder('tx')
      .leftJoinAndSelect('tx.voucher', 'voucher')
      .where('voucher.routerId = :routerId', { routerId })
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('tx.createdAt', 'DESC')
      .getMany();
    return txs;
  }
}
