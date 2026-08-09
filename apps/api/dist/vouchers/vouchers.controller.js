"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VouchersController = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const vouchers_service_1 = require("./vouchers.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_entity_1 = require("../users/user.entity");
let VouchersController = class VouchersController {
    constructor(vouchersService) {
        this.vouchersService = vouchersService;
    }
    generate(body) {
        return this.vouchersService.generate(body.routerId, body.packageId, body.quantity);
    }
    findByRouter(routerId, status) {
        return this.vouchersService.findByRouter(routerId, status);
    }
    findOne(id) {
        return this.vouchersService.findOne(id);
    }
};
exports.VouchersController = VouchersController;
tslib_1.__decorate([
    (0, common_1.Post)('generate'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", void 0)
], VouchersController.prototype, "generate", null);
tslib_1.__decorate([
    (0, common_1.Get)('router/:routerId'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('routerId')),
    tslib_1.__param(1, (0, common_1.Query)('status')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, String]),
    tslib_1.__metadata("design:returntype", void 0)
], VouchersController.prototype, "findByRouter", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], VouchersController.prototype, "findOne", null);
exports.VouchersController = VouchersController = tslib_1.__decorate([
    (0, common_1.Controller)('vouchers'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    tslib_1.__metadata("design:paramtypes", [vouchers_service_1.VouchersService])
], VouchersController);
//# sourceMappingURL=vouchers.controller.js.map