import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
export declare class InputSanitizerMiddleware implements NestMiddleware {
    private readonly maxBodySize;
    private readonly dangerousPatterns;
    use(req: Request, res: Response, next: NextFunction): void;
    private sanitizeObject;
    private sanitizeString;
}
