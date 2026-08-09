import { TransactionsService } from './transactions.service';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    create(body: {
        amount: number;
        routerId: string;
        packageId: string;
    }): Promise<import("./transaction.entity").Transaction>;
    findAll(page?: string, limit?: string): Promise<{
        transactions: import("./transaction.entity").Transaction[];
        total: number;
    }>;
    findByRouter(routerId: string, page?: string, limit?: string): Promise<import("./transaction.entity").Transaction[]>;
    findOne(id: string): Promise<import("./transaction.entity").Transaction>;
    handleWebhook(id: string, webhookData: any, notificationType: string): Promise<import("./transaction.entity").Transaction>;
}
