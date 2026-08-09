import { Voucher } from '../vouchers/voucher.entity';
export declare enum TransactionStatus {
    PENDING = "pending",
    SUCCESS = "success",
    FAILED = "failed",
    EXPIRED = "expired"
}
export declare class Transaction {
    id: string;
    invoiceNumber: string;
    amount: number;
    paymentMethod: string;
    status: TransactionStatus;
    paidAt?: Date;
    qrCodeUrl?: string;
    createdAt: Date;
    updatedAt: Date;
    voucher: Voucher;
    voucherId?: string;
}
