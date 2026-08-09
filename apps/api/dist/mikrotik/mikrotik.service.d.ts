import { Repository } from 'typeorm';
import { Router } from '../routers/router.entity';
import { Voucher } from '../vouchers/voucher.entity';
import { Transaction } from '../transactions/transaction.entity';
import { WalletsService } from '../wallets/wallets.service';
import { NotificationsService } from '../notifications/notifications.service';
export declare class MikrotikService {
    private routersRepository;
    private vouchersRepository;
    private transactionsRepository;
    private walletsService;
    private notificationsService;
    private readonly logger;
    constructor(routersRepository: Repository<Router>, vouchersRepository: Repository<Voucher>, transactionsRepository: Repository<Transaction>, walletsService: WalletsService, notificationsService: NotificationsService);
    activateVoucher(voucherId: string): Promise<Voucher>;
    processTransaction(transactionId: string): Promise<void>;
    syncOfflineLogs(routerId: string, logs: any[]): Promise<{
        synced: number;
    }>;
    checkRouterStatus(routerId: string): Promise<{
        id: string;
        name: string;
        status: "offline" | "online";
        lastSync: Date;
    }>;
    createHotspotUser(routerId: string, username: string, password: string, profile: string): Promise<{
        success: boolean;
        username: string;
        profile: string;
    }>;
    createHotspotProfile(routerId: string, name: string, rateLimit: string, validity: number): Promise<{
        success: boolean;
        name: string;
        rateLimit: string;
        validity: number;
    }>;
}
