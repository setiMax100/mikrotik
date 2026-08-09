import { Repository } from 'typeorm';
import { Transaction, TransactionStatus } from './transaction.entity';
import { Voucher } from '../vouchers/voucher.entity';
import { WalletsService } from '../wallets/wallets.service';
export declare class TransactionsService {
    private transactionsRepository;
    private vouchersRepository;
    private walletsService;
    constructor(transactionsRepository: Repository<Transaction>, vouchersRepository: Repository<Voucher>, walletsService: WalletsService);
    create(amount: number, routerId: string, packageId: string): Promise<Transaction>;
    updateStatus(id: string, status: TransactionStatus): Promise<Transaction>;
    getQRISRedirect(id: string): Promise<string>;
    findOne(id: string): Promise<Transaction>;
    findAll(page?: number, limit?: number): Promise<{
        transactions: Transaction[];
        total: number;
    }>;
    findByRouter(routerId: string, page?: number, limit?: number): Promise<Transaction[]>;
}
