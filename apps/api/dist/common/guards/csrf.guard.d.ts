import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class CSRFGuard implements CanActivate {
    private readonly excludedMethods;
    private readonly secretKey;
    canActivate(context: ExecutionContext): boolean;
}
