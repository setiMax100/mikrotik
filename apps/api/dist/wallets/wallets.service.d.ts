import { Repository, DataSource } from 'typeorm';
import { Wallet, WalletType } from './wallet.entity';
import { WalletMutation } from './wallet-mutation.entity';
import { Withdrawal } from './withdrawal.entity';
export declare class WalletsService {
    private walletsRepository;
    private mutationsRepository;
    private withdrawalsRepository;
    private dataSource;
    constructor(walletsRepository: Repository<Wallet>, mutationsRepository: Repository<WalletMutation>, withdrawalsRepository: Repository<Withdrawal>, dataSource: DataSource);
    getOrCreateWallet(userId: string, type: WalletType): Promise<Wallet>;
    getWallet(userId: string, type?: WalletType): Promise<Wallet>;
    getPrimaryWallet(userId: string): Promise<Wallet>;
    getReferralWallet(userId: string): Promise<Wallet>;
    addBalance(walletId: string, amount: number, description: string, transactionId?: string): Promise<Wallet>;
    subtractBalance(walletId: string, amount: number, description: string, transactionId?: string): Promise<Wallet>;
    createWithdrawal(userId: string, amount: number, walletType: WalletType, account: {
        number: string;
        name: string;
        bank: string;
    }): Promise<Withdrawal>;
    processWithdrawal(id: string, status: 'approved' | 'rejected'): Promise<Withdrawal>;
    getMutations(userId: string, walletType: WalletType, page?: number, limit?: number): Promise<{
        mutations: WalletMutation[];
        balance: number;
    }>;
    getWithdrawals(walletId: string): Promise<Withdrawal[]>;
    distributeCommission(amount: number, voucherRouterId: string, transactionId: string, uplineId?: string): Promise<void>;
}
