import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

interface RateLimitStore {
  count: number;
  resetTime: number;
}

@Injectable()
export class RateLimiterMiddleware implements NestMiddleware {
  private store = new Map<string, RateLimitStore>();
  private readonly windowMs = 60000; // 1 minute window
  private readonly maxRequests = 30; // 30 requests per minute per IP

  use(req: Request, res: Response, next: NextFunction) {
    const ip = this.getClientIP(req);
    const now = Date.now();

    let record = this.store.get(ip);

    if (!record || now > record.resetTime) {
      record = { count: 1, resetTime: now + this.windowMs };
      this.store.set(ip, record);
    } else {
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

  private getClientIP(req: Request): string {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string') {
      return forwarded.split(',')[0].trim();
    }
    return req.socket.remoteAddress || 'unknown';
  }

  private cleanupStore(now: number) {
    for (const [key, value] of this.store.entries()) {
      if (now > value.resetTime) {
        this.store.delete(key);
      }
    }
  }
}
