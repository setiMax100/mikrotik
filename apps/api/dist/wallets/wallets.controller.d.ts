import { WalletsService } from './wallets.service';
import { User } from '../users/user.entity';
import { WalletType } from './wallet.entity';
export declare class WalletsController {
    private readonly walletsService;
    constructor(walletsService: WalletsService);
    getPrimaryWallet(user: User): Promise<import("./wallet.entity").Wallet>;
    getReferralWallet(user: User): Promise<import("./wallet.entity").Wallet>;
    getPrimaryMutations(user: User, page?: string, limit?: string): Promise<{
        mutations: import("./wallet-mutation.entity").WalletMutation[];
        balance: number;
    }>;
    getReferralMutations(user: User, page?: string, limit?: string): Promise<{
        mutations: import("./wallet-mutation.entity").WalletMutation[];
        balance: number;
    }>;
    createWithdrawal(user: User, body: {
        amount: number;
        walletType: WalletType;
        accountNumber: string;
        accountName: string;
        bankName: string;
    }): Promise<import("./withdrawal.entity").Withdrawal>;
    getWithdrawals(user: User): Promise<import("./withdrawal.entity").Withdrawal[]>;
    approveWithdrawal(id: string): Promise<import("./withdrawal.entity").Withdrawal>;
    rejectWithdrawal(id: string): Promise<import("./withdrawal.entity").Withdrawal>;
}
