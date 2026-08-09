"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VouchersService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const voucher_entity_1 = require("./voucher.entity");
let VouchersService = class VouchersService {
    constructor(vouchersRepository) {
        this.vouchersRepository = vouchersRepository;
    }
    async generate(routerId, packageId, quantity = 10) {
        const vouchers = [];
        const prefix = 'VCH';
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        for (let i = 0; i < quantity; i++) {
            const code = prefix + '-' + Array.from({ length: 6 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
            const voucher = this.vouchersRepository.create({
                code,
                password: code,
                routerId,
                packageId,
                status: voucher_entity_1.VoucherStatus.UNUSED,
            });
            vouchers.push(voucher);
        }
        return this.vouchersRepository.save(vouchers);
    }
    async findByRouter(routerId, status) {
        const where = { routerId };
        if (status)
            where.status = status;
        return this.vouchersRepository.find({ where });
    }
    async findOne(id) {
        const voucher = await this.vouchersRepository.findOne({
            where: { id },
            relations: ['router', 'package'],
        });
        if (!voucher)
            throw new common_1.NotFoundException('Voucher tidak ditemukan');
        return voucher;
    }
    async updateStatus(id, status, activatedAt) {
        const voucher = await this.findOne(id);
        voucher.status = status;
        if (activatedAt)
            voucher.activatedAt = activatedAt;
        return this.vouchersRepository.save(voucher);
    }
};
exports.VouchersService = VouchersService;
exports.VouchersService = VouchersService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(voucher_entity_1.Voucher)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository])
], VouchersService);
//# sourceMappingURL=vouchers.service.js.map