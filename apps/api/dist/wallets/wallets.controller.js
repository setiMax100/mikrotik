"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsController = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const wallets_service_1 = require("./wallets.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_entity_1 = require("../users/user.entity");
const wallet_entity_1 = require("./wallet.entity");
let WalletsController = class WalletsController {
    constructor(walletsService) {
        this.walletsService = walletsService;
    }
    getPrimaryWallet(user) {
        return this.walletsService.getPrimaryWallet(user.id);
    }
    getReferralWallet(user) {
        return this.walletsService.getReferralWallet(user.id);
    }
    getPrimaryMutations(user, page = '1', limit = '20') {
        return this.walletsService.getMutations(user.id, wallet_entity_1.WalletType.PRIMARY, parseInt(page), parseInt(limit));
    }
    getReferralMutations(user, page = '1', limit = '20') {
        return this.walletsService.getMutations(user.id, wallet_entity_1.WalletType.REFERRAL, parseInt(page), parseInt(limit));
    }
    createWithdrawal(user, body) {
        return this.walletsService.createWithdrawal(user.id, body.amount, body.walletType, { number: body.accountNumber, name: body.accountName, bank: body.bankName });
    }
    async getWithdrawals(user) {
        const wallet = await this.walletsService.getPrimaryWallet(user.id);
        return this.walletsService.getWithdrawals(wallet.id);
    }
    approveWithdrawal(id) {
        return this.walletsService.processWithdrawal(id, 'approved');
    }
    rejectWithdrawal(id) {
        return this.walletsService.processWithdrawal(id, 'rejected');
    }
};
exports.WalletsController = WalletsController;
tslib_1.__decorate([
    (0, common_1.Get)('primary'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "getPrimaryWallet", null);
tslib_1.__decorate([
    (0, common_1.Get)('referral'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "getReferralWallet", null);
tslib_1.__decorate([
    (0, common_1.Get)('primary/mutations'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Query)('user')),
    tslib_1.__param(1, (0, common_1.Query)('page')),
    tslib_1.__param(2, (0, common_1.Query)('limit')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User, Object, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "getPrimaryMutations", null);
tslib_1.__decorate([
    (0, common_1.Get)('referral/mutations'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Query)('user')),
    tslib_1.__param(1, (0, common_1.Query)('page')),
    tslib_1.__param(2, (0, common_1.Query)('limit')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User, Object, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "getReferralMutations", null);
tslib_1.__decorate([
    (0, common_1.Post)('withdrawal'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Body)('user')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "createWithdrawal", null);
tslib_1.__decorate([
    (0, common_1.Get)('withdrawals'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User]),
    tslib_1.__metadata("design:returntype", Promise)
], WalletsController.prototype, "getWithdrawals", null);
tslib_1.__decorate([
    (0, common_1.Post)('withdrawals/:id/approve'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "approveWithdrawal", null);
tslib_1.__decorate([
    (0, common_1.Post)('withdrawals/:id/reject'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], WalletsController.prototype, "rejectWithdrawal", null);
exports.WalletsController = WalletsController = tslib_1.__decorate([
    (0, common_1.Controller)('wallets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    tslib_1.__metadata("design:paramtypes", [wallets_service_1.WalletsService])
], WalletsController);
//# sourceMappingURL=wallets.controller.js.map