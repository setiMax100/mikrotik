"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Withdrawal = exports.WithdrawalStatus = void 0;
const tslib_1 = require("tslib");
const typeorm_1 = require("typeorm");
const wallet_entity_1 = require("./wallet.entity");
var WithdrawalStatus;
(function (WithdrawalStatus) {
    WithdrawalStatus["PENDING"] = "pending";
    WithdrawalStatus["APPROVED"] = "approved";
    WithdrawalStatus["REJECTED"] = "rejected";
    WithdrawalStatus["PAID"] = "paid";
})(WithdrawalStatus || (exports.WithdrawalStatus = WithdrawalStatus = {}));
let Withdrawal = class Withdrawal {
};
exports.Withdrawal = Withdrawal;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 15, scale: 2 }),
    tslib_1.__metadata("design:type", Number)
], Withdrawal.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "accountNumber", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "accountName", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "bankName", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        length: 20,
        default: WithdrawalStatus.PENDING,
    }),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "status", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", Date)
], Withdrawal.prototype, "processedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "rejectedReason", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], Withdrawal.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], Withdrawal.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => wallet_entity_1.Wallet, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'wallet_id' }),
    tslib_1.__metadata("design:type", wallet_entity_1.Wallet)
], Withdrawal.prototype, "wallet", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Withdrawal.prototype, "walletId", void 0);
exports.Withdrawal = Withdrawal = tslib_1.__decorate([
    (0, typeorm_1.Entity)('withdrawals')
], Withdrawal);
//# sourceMappingURL=withdrawal.entity.js.map