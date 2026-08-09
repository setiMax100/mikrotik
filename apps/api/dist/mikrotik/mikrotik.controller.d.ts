import { MikrotikService } from './mikrotik.service';
export declare class MikrotikController {
    private readonly mikrotikService;
    constructor(mikrotikService: MikrotikService);
    syncOfflineLogs(routerId: string, body: {
        logs: any[];
    }): Promise<{
        synced: number;
    }>;
    checkStatus(routerId: string): Promise<{
        id: string;
        name: string;
        status: "offline" | "online";
        lastSync: Date;
    }>;
    activateVoucher(voucherId: string): Promise<import("../vouchers/voucher.entity").Voucher>;
    processTransaction(transactionId: string): Promise<void>;
}
