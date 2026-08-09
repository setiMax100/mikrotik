export declare class CreateRouterDto {
    name: string;
    ipAddress: string;
    apiPort?: number;
    username: string;
    password: string;
}
export declare class CreatePackageDto {
    name: string;
    price: number;
    durationMinutes: number;
    bandwidthLimit?: string;
}
export declare class CreateVoucherDto {
    routerId: string;
    packageId: string;
    quantity?: number;
}
export declare class CreateTransactionDto {
    amount: number;
    routerId: string;
    packageId: string;
}
export declare class CreateWithdrawalDto {
    amount: number;
    walletType: 'primary' | 'referral';
    accountNumber: string;
    accountName: string;
    bankName: string;
}
