"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DDoSGuard = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
let DDoSGuard = class DDoSGuard {
    constructor() {
        this.ipConnections = new Map();
        this.maxConnectionsPerIP = 50;
        this.cleanupInterval = 60000; // 1 minute
        setInterval(() => this.cleanup(), this.cleanupInterval);
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const ip = this.getClientIP(request);
        const count = this.ipConnections.get(ip) || 0;
        if (count >= this.maxConnectionsPerIP) {
            console.warn(`[DDoS] Connection limit exceeded for IP: ${ip}`);
            return false;
        }
        this.ipConnections.set(ip, count + 1);
        return true;
    }
    getClientIP(req) {
        const forwarded = req.headers['x-forwarded-for'];
        if (typeof forwarded === 'string') {
            return forwarded.split(',')[0].trim();
        }
        return req.socket.remoteAddress || 'unknown';
    }
    cleanup() {
        // Reset connection counts periodically
        this.ipConnections.clear();
    }
};
exports.DDoSGuard = DDoSGuard;
exports.DDoSGuard = DDoSGuard = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [])
], DDoSGuard);
//# sourceMappingURL=ddos.guard.js.map