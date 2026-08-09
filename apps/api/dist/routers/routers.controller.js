"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutersController = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const routers_service_1 = require("./routers.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_entity_1 = require("../users/user.entity");
let RoutersController = class RoutersController {
    constructor(routersService) {
        this.routersService = routersService;
    }
    create(body, user) {
        return this.routersService.create(user.id, body);
    }
    findAll(user) {
        return this.routersService.findAll(user.id, user.role);
    }
    findOne(id, user) {
        return this.routersService.findOne(id, user.id, user.role);
    }
    update(id, body, user) {
        return this.routersService.update(id, user.id, user.role, body);
    }
    remove(id, user) {
        return this.routersService.remove(id, user.id, user.role);
    }
    ping(id) {
        return this.routersService.ping(id);
    }
};
exports.RoutersController = RoutersController;
tslib_1.__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__param(1, (0, common_1.Body)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object, user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], RoutersController.prototype, "create", null);
tslib_1.__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], RoutersController.prototype, "findAll", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], RoutersController.prototype, "findOne", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__param(2, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Object, user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], RoutersController.prototype, "update", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__param(1, (0, common_1.Query)('user')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, user_entity_1.User]),
    tslib_1.__metadata("design:returntype", void 0)
], RoutersController.prototype, "remove", null);
tslib_1.__decorate([
    (0, common_1.Post)(':id/ping'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.OWNER),
    tslib_1.__param(0, (0, common_1.Param)('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], RoutersController.prototype, "ping", null);
exports.RoutersController = RoutersController = tslib_1.__decorate([
    (0, common_1.Controller)('routers'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    tslib_1.__metadata("design:paramtypes", [routers_service_1.RoutersService])
], RoutersController);
//# sourceMappingURL=routers.controller.js.map