"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Voucher = exports.VoucherStatus = void 0;
const tslib_1 = require("tslib");
const typeorm_1 = require("typeorm");
const router_entity_1 = require("../routers/router.entity");
const package_entity_1 = require("../packages/package.entity");
var VoucherStatus;
(function (VoucherStatus) {
    VoucherStatus["UNUSED"] = "unused";
    VoucherStatus["ACTIVE"] = "active";
    VoucherStatus["EXPIRED"] = "expired";
})(VoucherStatus || (exports.VoucherStatus = VoucherStatus = {}));
let Voucher = class Voucher {
};
exports.Voucher = Voucher;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], Voucher.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    tslib_1.__metadata("design:type", String)
], Voucher.prototype, "code", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Voucher.prototype, "password", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        length: 20,
        default: VoucherStatus.UNUSED,
    }),
    tslib_1.__metadata("design:type", String)
], Voucher.prototype, "status", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", Date)
], Voucher.prototype, "activatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", Date)
], Voucher.prototype, "expiresAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], Voucher.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], Voucher.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => router_entity_1.Router, { onDelete: 'CASCADE' }),
    tslib_1.__metadata("design:type", router_entity_1.Router)
], Voucher.prototype, "router", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Voucher.prototype, "routerId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => package_entity_1.Package, { onDelete: 'CASCADE' }),
    tslib_1.__metadata("design:type", package_entity_1.Package)
], Voucher.prototype, "package", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Voucher.prototype, "packageId", void 0);
exports.Voucher = Voucher = tslib_1.__decorate([
    (0, typeorm_1.Entity)('vouchers')
], Voucher);
//# sourceMappingURL=voucher.entity.js.map