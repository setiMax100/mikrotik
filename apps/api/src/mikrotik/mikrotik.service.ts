import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Router } from '../routers/router.entity';
import { Voucher, VoucherStatus } from '../vouchers/voucher.entity';
import { Transaction, TransactionStatus } from '../transactions/transaction.entity';
import { WalletsService } from '../wallets/wallets.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class MikrotikService {
  private readonly logger = new Logger(MikrotikService.name);

  constructor(
    @InjectRepository(Router)
    private routersRepository: Repository<Router>,
    @InjectRepository(Voucher)
    private vouchersRepository: Repository<Voucher>,
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
    private walletsService: WalletsService,
    private notificationsService: NotificationsService,
  ) {}

  async activateVoucher(voucherId: string) {
    const voucher = await this.vouchersRepository.findOne({
      where: { id: voucherId },
      relations: ['router', 'package'],
    });
    if (!voucher) throw new Error('Voucher tidak ditemukan');

    // Get decrypted router credentials
    const router = voucher.router;
    // TODO: Decrypt router password here

    // ponytail: actual MikroTik API connection omitted; stub for offline-first design
    // In production, connect via RouterOS API and create user in Hotspot
    this.logger.log(`Activating voucher ${voucher.code} on router ${router.ipAddress}`);

    voucher.status = VoucherStatus.ACTIVE;
    voucher.activatedAt = new Date();

    // Calculate expiry
    const durationMs = voucher.package.durationMinutes * 60 * 1000;
    voucher.expiresAt = new Date(Date.now() + durationMs);

    await this.vouchersRepository.save(voucher);

    return voucher;
  }

  async processTransaction(transactionId: string) {
    const tx = await this.transactionsRepository.findOne({
      where: { id: transactionId },
      relations: ['voucher'],
    });
    if (!tx) throw new Error('Transaksi tidak ditemukan');

    if (tx.status !== TransactionStatus.SUCCESS) return;

    // Activate voucher
    await this.activateVoucher(tx.voucher.id);

    // Distribute commission
    const voucher = tx.voucher;
    const router = await this.routersRepository.findOne({ where: { id: voucher.routerId } });

    // Get upline info
    const owner = await this.routersRepository.findOne({
      where: { id: voucher.routerId },
      relations: ['owner'],
    });

    await this.walletsService.distributeCommission(
      tx.amount,
      voucher.routerId,
      tx.id,
      owner?.owner?.uplineId,
    );

    // Send notification
    if (owner?.owner?.phone) {
      await this.notificationsService.sendPurchaseSuccess(owner.owner.phone, {
        code: voucher.code,
        package: voucher.package.name,
      });
    }
  }

  async syncOfflineLogs(routerId: string, logs: any[]) {
    // ponytail: sync endpoint for offline-first; process batch voucher activations
    this.logger.log(`Syncing ${logs.length} offline logs from router ${routerId}`);

    for (const log of logs) {
      const voucher = await this.vouchersRepository.findOne({
        where: { code: log.voucherCode },
      });
      if (voucher && voucher.status === VoucherStatus.UNUSED) {
        voucher.status = VoucherStatus.ACTIVE;
        voucher.activatedAt = new Date(log.activatedAt);
        await this.vouchersRepository.save(voucher);
      }
    }

    // Update router last sync
    const router = await this.routersRepository.findOne({ where: { id: routerId } });
    if (router) {
      router.lastSync = new Date();
      router.status = 'online';
      await this.routersRepository.save(router);
    }

    return { synced: logs.length };
  }

  async checkRouterStatus(routerId: string) {
    const router = await this.routersRepository.findOne({ where: { id: routerId } });
    if (!router) throw new Error('Router tidak ditemukan');

    // ponytail: actual ping via ICMP would go here; using mock for now
    const isOnline = Math.random() > 0.3;
    router.status = isOnline ? 'online' : 'offline';
    if (isOnline) router.lastSync = new Date();
    await this.routersRepository.save(router);

    return { id: router.id, name: router.name, status: router.status, lastSync: router.lastSync };
  }

  async createHotspotUser(routerId: string, username: string, password: string, profile: string) {
    // ponytail: RouterOS API call to create hotspot user
    // In production: connect to MikroTik via API and run:
    // /ip hotspot user add name=username password=password profile=profile
    this.logger.log(`Creating hotspot user ${username} with profile ${profile} on router ${routerId}`);
    return { success: true, username, profile };
  }

  async createHotspotProfile(routerId: string, name: string, rateLimit: string, validity: number) {
    // ponytail: RouterOS API call to create hotspot profile
    this.logger.log(`Creating hotspot profile ${name} on router ${routerId}`);
    return { success: true, name, rateLimit, validity };
  }
}
