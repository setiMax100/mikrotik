import { Wallet } from './wallet.entity';
export declare enum WithdrawalStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    PAID = "paid"
}
export declare class Withdrawal {
    id: string;
    amount: number;
    accountNumber: string;
    accountName: string;
    bankName: string;
    status: WithdrawalStatus;
    processedAt?: Date;
    rejectedReason?: string;
    createdAt: Date;
    updatedAt: Date;
    wallet: Wallet;
    walletId: string;
}
