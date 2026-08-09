import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Router } from '../routers/router.entity';
import { Transaction } from '../transactions/transaction.entity';
export declare class AdminService {
    private usersRepository;
    private routersRepository;
    private transactionsRepository;
    constructor(usersRepository: Repository<User>, routersRepository: Repository<Router>, transactionsRepository: Repository<Transaction>);
    getDashboardStats(): Promise<{
        totalOwners: number;
        totalRouters: number;
        onlineRouters: number;
        offlineRouters: number;
        totalTransactions: number;
        todayTransactions: number;
        todayRevenue: any;
    }>;
    getOwnerStats(): Promise<{
        id: string;
        name: string;
        email: string;
        phone: string;
        referralCode: string;
        isActive: boolean;
        createdAt: Date;
    }[]>;
    getRouterStats(): Promise<{
        id: string;
        name: string;
        ipAddress: string;
        status: "offline" | "online";
        lastSync: Date;
        ownerId: string;
    }[]>;
    getTransactionStats(): Promise<any[]>;
}
