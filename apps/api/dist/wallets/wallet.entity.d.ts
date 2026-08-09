import { User } from '../users/user.entity';
export declare enum WalletType {
    PRIMARY = "primary",
    REFERRAL = "referral"
}
export declare class Wallet {
    id: string;
    type: WalletType;
    balance: number;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    userId: string;
}
