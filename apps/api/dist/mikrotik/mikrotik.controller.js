"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MikrotikController = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const mikrotik_service_1 = require("./mikrotik.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_entity_1 = require("../users/user.entity");
let MikrotikController = class MikrotikController {
    constructor(mikrotikService) {
        this.mikrotikService = mikrotikService;
    }
    syncOfflineLogs(routerId, body) {
        return this.mikrotikService.syncOfflineLogs(routerId, body.logs);
    }
    checkStatus(routerId) {
        return this.mikrotikService.checkRouterStatus(routerId);
    }
    activateVoucher(voucherId) {
        return this.mikrotikService.activateVoucher(voucherId);
    }
    processTransaction(transactionId) {
        return this.mikrotikService.processTransaction(transactionId);
    }
};
exports.MikrotikController = MikrotikController;
tslib_1.__decorate([
    (0, common_1.Post)('sync/offline-logs'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('routerId')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], MikrotikController.prototype, "syncOfflineLogs", null);
tslib_1.__decorate([
    (0, common_1.Post)('status/:routerId'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('routerId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], MikrotikController.prototype, "checkStatus", null);
tslib_1.__decorate([
    (0, common_1.Post)('voucher/:voucherId/activate'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('voucherId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], MikrotikController.prototype, "activateVoucher", null);
tslib_1.__decorate([
    (0, common_1.Post)('transaction/:transactionId/process'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN),
    tslib_1.__param(0, (0, common_1.Param)('transactionId')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], MikrotikController.prototype, "processTransaction", null);
exports.MikrotikController = MikrotikController = tslib_1.__decorate([
    (0, common_1.Controller)('mikrotik'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    tslib_1.__metadata("design:paramtypes", [mikrotik_service_1.MikrotikService])
], MikrotikController);
//# sourceMappingURL=mikrotik.controller.js.map