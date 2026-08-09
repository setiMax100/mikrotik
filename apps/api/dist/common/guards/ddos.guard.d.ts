import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class DDoSGuard implements CanActivate {
    private ipConnections;
    private readonly maxConnectionsPerIP;
    private readonly cleanupInterval;
    constructor();
    canActivate(context: ExecutionContext): boolean;
    private getClientIP;
    private cleanup;
}
