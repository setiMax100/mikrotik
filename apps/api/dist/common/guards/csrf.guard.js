"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CSRFGuard = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
let CSRFGuard = class CSRFGuard {
    constructor() {
        this.excludedMethods = ['GET', 'HEAD', 'OPTIONS'];
        this.secretKey = process.env.CSRF_SECRET || 'csrf-secret-change-in-production';
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        // Skip CSRF check for safe methods
        if (this.excludedMethods.includes(request.method)) {
            return true;
        }
        // Check for CSRF token in headers
        const csrfToken = request.headers['x-csrf-token'] || request.headers['x-xsrf-token'];
        if (!csrfToken) {
            // For API endpoints, we allow Bearer token auth as CSRF protection
            const authHeader = request.headers.authorization;
            if (authHeader && authHeader.startsWith('Bearer ')) {
                return true;
            }
            // Allow requests without CSRF token for public endpoints (will be handled by route guards)
            return true;
        }
        // Validate CSRF token (simplified - in production use proper CSRF library)
        try {
            const decoded = Buffer.from(csrfToken, 'base64').toString();
            const parsed = JSON.parse(decoded);
            const now = Date.now();
            // Token valid for 1 hour
            if (now - parsed.ts > 3600000) {
                return false;
            }
            return true;
        }
        catch {
            return false;
        }
    }
};
exports.CSRFGuard = CSRFGuard;
exports.CSRFGuard = CSRFGuard = tslib_1.__decorate([
    (0, common_1.Injectable)()
], CSRFGuard);
//# sourceMappingURL=csrf.guard.js.map