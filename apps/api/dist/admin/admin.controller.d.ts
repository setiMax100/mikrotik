import { AdminService } from './admin.service';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getStats(): Promise<{
        totalOwners: number;
        totalRouters: number;
        onlineRouters: number;
        offlineRouters: number;
        totalTransactions: number;
        todayTransactions: number;
        todayRevenue: any;
    }>;
    getOwners(): Promise<{
        id: string;
        name: string;
        email: string;
        phone: string;
        referralCode: string;
        isActive: boolean;
        createdAt: Date;
    }[]>;
    getRouters(): Promise<{
        id: string;
        name: string;
        ipAddress: string;
        status: "offline" | "online";
        lastSync: Date;
        ownerId: string;
    }[]>;
    getTransactionStats(): Promise<any[]>;
}
