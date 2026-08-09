import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class InputSanitizerMiddleware implements NestMiddleware {
  private readonly maxBodySize = 1024 * 1024; // 1MB max body size
  private readonly dangerousPatterns = [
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

  use(req: Request, res: Response, next: NextFunction) {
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

  private sanitizeObject(obj: Record<string, any>): Record<string, any> {
    const sanitized: Record<string, any> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string') {
        sanitized[key] = this.sanitizeString(value);
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeObject(value);
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  }

  private sanitizeString(str: string): string {
    // Remove dangerous characters and HTML entities
    return str
      .replace(/[<>]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
      .trim();
  }
}
