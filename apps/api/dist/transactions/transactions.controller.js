"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsController = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const transactions_service_1 = require("./transactions.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_entity_1 = require("../users/user.entity");
let TransactionsController = class TransactionsController {
    constructor(transactionsService) {
        this.transactionsService = transactionsService;
    }
    create(body) {
        return this.transactionsService.create(body.amount, body.routerId, body.packageId);
    }
    findAll(page = '1', limit = '20') {
        return this.transactionsService.findAll(parseInt(page), parseInt(limit));
    }
    findByRouter(routerId, page = '1', limit = '20') {
        return this.transactionsService.findByRouter(routerId, parseInt(page), parseInt(limit));
    }
    findOne(id) {
        return this.transactionsService.findOne(id);
    }
    async handleWebhook(id, webhookData, notificationType) {
        // Handle Midtrans/Xendit webhook
        // TODO: Verify webhook signature
        let status = webhookData.transaction_status;
        if (status === 'capture' || status === 'settlement') {
            status = 'success';
        }
        else if (status === 'deny' || status === 'cancel' || status === 'expire') {
            status = 'failed';
        }
        else if (status === 'pending') {
            status = 'pending';
        }
        return this.transactionsService.updateStatus(id, status);
    }
};
exports.TransactionsController = TransactionsController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", void 0)
], TransactionsController.prototype, "create", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Query)('page')),
    tslib_1.__param(1, (0, common_1.Query)('limit')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], TransactionsController.prototype, "findAll", null);
tslib_1.__decorate([
    (0, common_1.Get)('router/:routerId'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('routerId')),
    tslib_1.__param(1, (0, common_1.Query)('page')),
    tslib_1.__param(2, (0, common_1.Query)('limit')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], TransactionsController.prototype, "findByRouter", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], TransactionsController.prototype, "findOne", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/webhook'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Headers)('x-midtrans-notification')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object, String]),
    tslib_1.__metadata("design:returntype", Promise)
], TransactionsController.prototype, "handleWebhook", null);
exports.TransactionsController = TransactionsController = tslib_1.__decorate([
    (0, common_1.Controller)('transactions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    tslib_1.__metadata("design:paramtypes", [transactions_service_1.TransactionsService])
], TransactionsController);
//# sourceMappingURL=transactions.controller.js.map