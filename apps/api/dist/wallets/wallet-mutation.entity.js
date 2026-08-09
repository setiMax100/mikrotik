"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletMutation = exports.MutationType = void 0;
const tslib_1 = require("tslib");
const typeorm_1 = require("typeorm");
const wallet_entity_1 = require("./wallet.entity");
const transaction_entity_1 = require("../transactions/transaction.entity");
var MutationType;
(function (MutationType) {
    MutationType["CREDIT"] = "credit";
    MutationType["DEBIT"] = "debit";
})(MutationType || (exports.MutationType = MutationType = {}));
let WalletMutation = class WalletMutation {
};
exports.WalletMutation = WalletMutation;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], WalletMutation.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 15, scale: 2 }),
    tslib_1.__metadata("design:type", Number)
], WalletMutation.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        length: 20,
    }),
    tslib_1.__metadata("design:type", String)
], WalletMutation.prototype, "type", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], WalletMutation.prototype, "description", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], WalletMutation.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => wallet_entity_1.Wallet, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'wallet_id' }),
    tslib_1.__metadata("design:type", wallet_entity_1.Wallet)
], WalletMutation.prototype, "wallet", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], WalletMutation.prototype, "walletId", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => transaction_entity_1.Transaction, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'transaction_id' }),
    tslib_1.__metadata("design:type", transaction_entity_1.Transaction)
], WalletMutation.prototype, "transaction", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    tslib_1.__metadata("design:type", String)
], WalletMutation.prototype, "transactionId", void 0);
exports.WalletMutation = WalletMutation = tslib_1.__decorate([
    (0, typeorm_1.Entity)('wallet_mutations')
], WalletMutation);
//# sourceMappingURL=wallet-mutation.entity.js.map