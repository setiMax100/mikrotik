import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class DDoSGuard implements CanActivate {
  private ipConnections = new Map<string, number>();
  private readonly maxConnectionsPerIP = 50;
  private readonly cleanupInterval = 60000; // 1 minute

  constructor() {
    setInterval(() => this.cleanup(), this.cleanupInterval);
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const ip = this.getClientIP(request);

    const count = this.ipConnections.get(ip) || 0;
    if (count >= this.maxConnectionsPerIP) {
      console.warn(`[DDoS] Connection limit exceeded for IP: ${ip}`);
      return false;
    }

    this.ipConnections.set(ip, count + 1);
    return true;
  }

  private getClientIP(req: Request): string {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string') {
      return forwarded.split(',')[0].trim();
    }
    return req.socket.remoteAddress || 'unknown';
  }

  private cleanup() {
    // Reset connection counts periodically
    this.ipConnections.clear();
  }
}
