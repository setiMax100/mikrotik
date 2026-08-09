"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("./transaction.entity");
const voucher_entity_1 = require("../vouchers/voucher.entity");
const wallets_service_1 = require("../wallets/wallets.service");
let TransactionsService = class TransactionsService {
    constructor(transactionsRepository, vouchersRepository, walletsService) {
        this.transactionsRepository = transactionsRepository;
        this.vouchersRepository = vouchersRepository;
        this.walletsService = walletsService;
    }
    async create(amount, routerId, packageId) {
        const invoiceNumber = `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999999)).padStart(6, '0')}`;
        const tx = this.transactionsRepository.create({
            invoiceNumber,
            amount,
            paymentMethod: 'qris',
            status: transaction_entity_1.TransactionStatus.PENDING,
        });
        const saved = await this.transactionsRepository.save(tx);
        // TODO: Generate QRIS and return QR code URL
        saved.qrCodeUrl = `https://api.midtrans.com/v2/charge/${invoiceNumber}/qris`;
        return saved;
    }
    async updateStatus(id, status) {
        const tx = await this.transactionsRepository.findOne({ where: { id } });
        if (!tx)
            throw new common_1.NotFoundException('Transaksi tidak ditemukan');
        tx.status = status;
        if (status === transaction_entity_1.TransactionStatus.SUCCESS) {
            tx.paidAt = new Date();
        }
        return this.transactionsRepository.save(tx);
    }
    async getQRISRedirect(id) {
        const tx = await this.findOne(id);
        return tx.qrCodeUrl || '';
    }
    async findOne(id) {
        const tx = await this.transactionsRepository.findOne({
            where: { id },
            relations: ['voucher'],
        });
        if (!tx)
            throw new common_1.NotFoundException('Transaksi tidak ditemukan');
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
    async findByRouter(routerId, page = 1, limit = 20) {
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
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(voucher_entity_1.Voucher)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        wallets_service_1.WalletsService])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map