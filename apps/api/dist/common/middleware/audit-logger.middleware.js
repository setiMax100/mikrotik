"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLoggerMiddleware = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
let AuditLoggerMiddleware = class AuditLoggerMiddleware {
    constructor() {
        this.logs = [];
        this.maxLogs = 10000;
    }
    use(req, res, next) {
        const startTime = Date.now();
        const ip = this.getClientIP(req);
        // Log suspicious activities
        this.checkSuspiciousActivity(req, ip);
        res.on('finish', () => {
            const responseTime = Date.now() - startTime;
            const entry = {
                timestamp: new Date(),
                ip,
                method: req.method,
                path: req.path,
                userAgent: req.headers['user-agent'] || 'unknown',
                statusCode: res.statusCode,
                responseTime,
                userId: req.user?.sub,
            };
            this.logs.push(entry);
            // Cleanup old logs
            if (this.logs.length > this.maxLogs) {
                this.logs = this.logs.slice(-this.maxLogs);
            }
            // Alert on suspicious patterns
            if (res.statusCode >= 500) {
                console.warn(`[AUDIT] Server Error: ${req.method} ${req.path} from ${ip} (${responseTime}ms)`);
            }
            if (responseTime > 5000) {
                console.warn(`[AUDIT] Slow Request: ${req.method} ${req.path} from ${ip} (${responseTime}ms)`);
            }
        });
        next();
    }
    getClientIP(req) {
        const forwarded = req.headers['x-forwarded-for'];
        if (typeof forwarded === 'string') {
            return forwarded.split(',')[0].trim();
        }
        return req.socket.remoteAddress || 'unknown';
    }
    checkSuspiciousActivity(req, ip) {
        const path = req.path.toLowerCase();
        const userAgent = (req.headers['user-agent'] || '').toLowerCase();
        // Check for common attack patterns in URL
        const suspiciousPatterns = [
            '../',
            '..%2f',
            '%2e%2e',
            'etc/passwd',
            'etc/shadow',
            'wp-admin',
            'wp-login',
            'phpmyadmin',
            '.env',
            '.git',
            'cmd=',
            'exec=',
            'system(',
            'eval(',
            '<script',
            'union select',
            'drop table',
            'insert into',
            ';--',
            "' OR '1'='1",
            '1=1',
        ];
        for (const pattern of suspiciousPatterns) {
            if (path.includes(pattern) || userAgent.includes(pattern)) {
                console.warn(`[SECURITY] Suspicious activity detected from ${ip}: ${req.method} ${req.path}`);
                console.warn(`[SECURITY] User-Agent: ${userAgent}`);
                break;
            }
        }
    }
    getLogs() {
        return this.logs.slice(-100); // Return last 100 entries
    }
};
exports.AuditLoggerMiddleware = AuditLoggerMiddleware;
exports.AuditLoggerMiddleware = AuditLoggerMiddleware = tslib_1.__decorate([
    (0, common_1.Injectable)()
], AuditLoggerMiddleware);
//# sourceMappingURL=audit-logger.middleware.js.map