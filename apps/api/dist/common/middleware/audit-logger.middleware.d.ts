import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
export interface AuditLogEntry {
    timestamp: Date;
    ip: string;
    method: string;
    path: string;
    userAgent: string;
    statusCode: number;
    responseTime: number;
    userId?: string;
}
export declare class AuditLoggerMiddleware implements NestMiddleware {
    private logs;
    private readonly maxLogs;
    use(req: Request, res: Response, next: NextFunction): void;
    private getClientIP;
    private checkSuspiciousActivity;
    getLogs(): AuditLogEntry[];
}
