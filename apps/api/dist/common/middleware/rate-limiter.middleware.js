"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiterMiddleware = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
let RateLimiterMiddleware = class RateLimiterMiddleware {
    constructor() {
        this.store = new Map();
        this.windowMs = 60000; // 1 minute window
        this.maxRequests = 30; // 30 requests per minute per IP
    }
    use(req, res, next) {
        const ip = this.getClientIP(req);
        const now = Date.now();
        let record = this.store.get(ip);
        if (!record || now > record.resetTime) {
            record = { count: 1, resetTime: now + this.windowMs };
            this.store.set(ip, record);
        }
        else {
            record.count++;
        }
        // Set rate limit headers
        res.setHeader('X-RateLimit-Limit', this.maxRequests);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, this.maxRequests - record.count));
        res.setHeader('X-RateLimit-Reset', Math.ceil(record.resetTime / 1000));
        if (record.count > this.maxRequests) {
            res.setHeader('Retry-After', Math.ceil((record.resetTime - now) / 1000));
            res.status(429).json({
                statusCode: 429,
                message: 'Terlalu banyak permintaan. Silakan coba lagi nanti.',
                error: 'Too Many Requests',
            });
            return;
        }
        // Cleanup old records periodically (every 100 requests)
        if (Math.random() < 0.01) {
            this.cleanupStore(now);
        }
        next();
    }
    getClientIP(req) {
        const forwarded = req.headers['x-forwarded-for'];
        if (typeof forwarded === 'string') {
            return forwarded.split(',')[0].trim();
        }
        return req.socket.remoteAddress || 'unknown';
    }
    cleanupStore(now) {
        for (const [key, value] of this.store.entries()) {
            if (now > value.resetTime) {
                this.store.delete(key);
            }
        }
    }
};
exports.RateLimiterMiddleware = RateLimiterMiddleware;
exports.RateLimiterMiddleware = RateLimiterMiddleware = tslib_1.__decorate([
    (0, common_1.Injectable)()
], RateLimiterMiddleware);
//# sourceMappingURL=rate-limiter.middleware.js.map