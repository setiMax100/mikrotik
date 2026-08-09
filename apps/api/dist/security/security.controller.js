"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityController = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const user_entity_1 = require("../users/user.entity");
let SecurityController = class SecurityController {
    getSecurityHeaders() {
        return {
            security: {
                xssProtection: 'X-XSS-Protection: 1; mode=block',
                contentTypeSniffing: 'X-Content-Type-Options: nosniff',
                clickjacking: 'X-Frame-Options: DENY',
                hsts: 'Strict-Transport-Security: max-age=31536000; includeSubDomains',
                csp: 'Content-Security-Policy: default-src self',
                referrerPolicy: 'Referrer-Policy: strict-origin-when-cross-origin',
                permissionsPolicy: 'Permissions-Policy: camera=(), microphone=()',
            },
            status: 'enabled',
        };
    }
    getSecurityStatus() {
        return {
            rateLimiting: 'enabled',
            inputSanitization: 'enabled',
            cors: 'restricted',
            sqlInjection: 'protected (TypeORM parameterized)',
            xssProtection: 'enabled',
            csrfProtection: 'enabled (Bearer token)',
            passwordHashing: 'bcrypt (cost 10)',
            credentialEncryption: 'AES-256-CBC',
            auditLogging: 'enabled',
            requestTimeout: '30s',
            maxBodySize: '1MB',
        };
    }
};
exports.SecurityController = SecurityController;
tslib_1.__decorate([
    (0, common_1.Get)('headers'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN),
    (0, common_1.Header)('Content-Type', 'application/json'),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", void 0)
], SecurityController.prototype, "getSecurityHeaders", null);
tslib_1.__decorate([
    (0, common_1.Get)('status'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.SUPERADMIN, user_entity_1.UserRole.ADMIN),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", void 0)
], SecurityController.prototype, "getSecurityStatus", null);
exports.SecurityController = SecurityController = tslib_1.__decorate([
    (0, common_1.Controller)('security'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard)
], SecurityController);
//# sourceMappingURL=security.controller.js.map