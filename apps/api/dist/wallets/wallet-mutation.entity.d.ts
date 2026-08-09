import { Wallet } from './wallet.entity';
import { Transaction } from '../transactions/transaction.entity';
export declare enum MutationType {
    CREDIT = "credit",
    DEBIT = "debit"
}
export declare class WalletMutation {
    id: string;
    amount: number;
    type: MutationType;
    description: string;
    createdAt: Date;
    wallet: Wallet;
    walletId: string;
    transaction?: Transaction;
    transactionId?: string;
}
