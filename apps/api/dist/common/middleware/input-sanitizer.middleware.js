"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputSanitizerMiddleware = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
let InputSanitizerMiddleware = class InputSanitizerMiddleware {
    constructor() {
        this.maxBodySize = 1024 * 1024; // 1MB max body size
        this.dangerousPatterns = [
            /<script[\s\S]*?<\/script>/gi,
            /javascript:/gi,
            /on\w+\s*=/gi,
            /<iframe[\s\S]*?<\/iframe>/gi,
            /<object[\s\S]*?<\/object>/gi,
            /<embed[\s\S]*?<\/embed>/gi,
            /<svg[\s\S]*?<\/svg>/gi,
            /<img[^>]+onerror/gi,
            /expression\s*\(/gi,
            /vbscript:/gi,
            /data:text\/html/gi,
            /<link[^>]+rel/gi,
        ];
    }
    use(req, res, next) {
        // Check content length
        const contentLength = parseInt(req.headers['content-length'] || '0');
        if (contentLength > this.maxBodySize) {
            res.status(413).json({
                statusCode: 413,
                message: 'Payload terlalu besar. Maksimal 1MB.',
                error: 'Payload Too Large',
            });
            return;
        }
        // Sanitize query parameters
        if (req.query) {
            req.query = this.sanitizeObject(req.query);
        }
        // Sanitize URL parameters
        if (req.params) {
            req.params = this.sanitizeObject(req.params);
        }
        // Check body for dangerous patterns (for POST/PUT/PATCH)
        if (req.body && typeof req.body === 'object') {
            const bodyStr = JSON.stringify(req.body);
            for (const pattern of this.dangerousPatterns) {
                if (pattern.test(bodyStr)) {
                    res.status(400).json({
                        statusCode: 400,
                        message: 'Input mengandung konten yang tidak aman.',
                        error: 'Bad Request',
                    });
                    return;
                }
            }
            req.body = this.sanitizeObject(req.body);
        }
        next();
    }
    sanitizeObject(obj) {
        const sanitized = {};
        for (const [key, value] of Object.entries(obj)) {
            if (typeof value === 'string') {
                sanitized[key] = this.sanitizeString(value);
            }
            else if (typeof value === 'object' && value !== null) {
                sanitized[key] = this.sanitizeObject(value);
            }
            else {
                sanitized[key] = value;
            }
        }
        return sanitized;
    }
    sanitizeString(str) {
        // Remove dangerous characters and HTML entities
        return str
            .replace(/[<>]/g, '')
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;')
            .trim();
    }
};
exports.InputSanitizerMiddleware = InputSanitizerMiddleware;
exports.InputSanitizerMiddleware = InputSanitizerMiddleware = tslib_1.__decorate([
    (0, common_1.Injectable)()
], InputSanitizerMiddleware);
//# sourceMappingURL=input-sanitizer.middleware.js.map