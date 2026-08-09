"use strict";
var MikrotikService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MikrotikService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const router_entity_1 = require("../routers/router.entity");
const voucher_entity_1 = require("../vouchers/voucher.entity");
const transaction_entity_1 = require("../transactions/transaction.entity");
const wallets_service_1 = require("../wallets/wallets.service");
const notifications_service_1 = require("../notifications/notifications.service");
let MikrotikService = MikrotikService_1 = class MikrotikService {
    constructor(routersRepository, vouchersRepository, transactionsRepository, walletsService, notificationsService) {
        this.routersRepository = routersRepository;
        this.vouchersRepository = vouchersRepository;
        this.transactionsRepository = transactionsRepository;
        this.walletsService = walletsService;
        this.notificationsService = notificationsService;
        this.logger = new common_1.Logger(MikrotikService_1.name);
    }
    async activateVoucher(voucherId) {
        const voucher = await this.vouchersRepository.findOne({
            where: { id: voucherId },
            relations: ['router', 'package'],
        });
        if (!voucher)
            throw new Error('Voucher tidak ditemukan');
        // Get decrypted router credentials
        const router = voucher.router;
        // TODO: Decrypt router password here
        // ponytail: actual MikroTik API connection omitted; stub for offline-first design
        // In production, connect via RouterOS API and create user in Hotspot
        this.logger.log(`Activating voucher ${voucher.code} on router ${router.ipAddress}`);
        voucher.status = voucher_entity_1.VoucherStatus.ACTIVE;
        voucher.activatedAt = new Date();
        // Calculate expiry
        const durationMs = voucher.package.durationMinutes * 60 * 1000;
        voucher.expiresAt = new Date(Date.now() + durationMs);
        await this.vouchersRepository.save(voucher);
        return voucher;
    }
    async processTransaction(transactionId) {
        const tx = await this.transactionsRepository.findOne({
            where: { id: transactionId },
            relations: ['voucher'],
        });
        if (!tx)
            throw new Error('Transaksi tidak ditemukan');
        if (tx.status !== transaction_entity_1.TransactionStatus.SUCCESS)
            return;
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
        await this.walletsService.distributeCommission(tx.amount, voucher.routerId, tx.id, owner?.owner?.uplineId);
        // Send notification
        if (owner?.owner?.phone) {
            await this.notificationsService.sendPurchaseSuccess(owner.owner.phone, {
                code: voucher.code,
                package: voucher.package.name,
            });
        }
    }
    async syncOfflineLogs(routerId, logs) {
        // ponytail: sync endpoint for offline-first; process batch voucher activations
        this.logger.log(`Syncing ${logs.length} offline logs from router ${routerId}`);
        for (const log of logs) {
            const voucher = await this.vouchersRepository.findOne({
                where: { code: log.voucherCode },
            });
            if (voucher && voucher.status === voucher_entity_1.VoucherStatus.UNUSED) {
                voucher.status = voucher_entity_1.VoucherStatus.ACTIVE;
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
    async checkRouterStatus(routerId) {
        const router = await this.routersRepository.findOne({ where: { id: routerId } });
        if (!router)
            throw new Error('Router tidak ditemukan');
        // ponytail: actual ping via ICMP would go here; using mock for now
        const isOnline = Math.random() > 0.3;
        router.status = isOnline ? 'online' : 'offline';
        if (isOnline)
            router.lastSync = new Date();
        await this.routersRepository.save(router);
        return { id: router.id, name: router.name, status: router.status, lastSync: router.lastSync };
    }
    async createHotspotUser(routerId, username, password, profile) {
        // ponytail: RouterOS API call to create hotspot user
        // In production: connect to MikroTik via API and run:
        // /ip hotspot user add name=username password=password profile=profile
        this.logger.log(`Creating hotspot user ${username} with profile ${profile} on router ${routerId}`);
        return { success: true, username, profile };
    }
    async createHotspotProfile(routerId, name, rateLimit, validity) {
        // ponytail: RouterOS API call to create hotspot profile
        this.logger.log(`Creating hotspot profile ${name} on router ${routerId}`);
        return { success: true, name, rateLimit, validity };
    }
};
exports.MikrotikService = MikrotikService;
exports.MikrotikService = MikrotikService = MikrotikService_1 = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(router_entity_1.Router)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(voucher_entity_1.Voucher)),
    tslib_1.__param(2, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        wallets_service_1.WalletsService,
        notifications_service_1.NotificationsService])
], MikrotikService);
//# sourceMappingURL=mikrotik.service.js.map