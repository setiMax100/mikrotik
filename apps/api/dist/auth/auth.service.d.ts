import { JwtService } from '@nestjs/jwt';
import { Repository, DataSource } from 'typeorm';
import { User, UserRole } from '../users/user.entity';
import { Wallet } from '../wallets/wallet.entity';
export declare class AuthService {
    private usersRepository;
    private walletsRepository;
    private dataSource;
    private jwtService;
    constructor(usersRepository: Repository<User>, walletsRepository: Repository<Wallet>, dataSource: DataSource, jwtService: JwtService);
    login(email: string, password: string): Promise<{
        access_token: string;
        user: {
            id: string;
            name: string;
            email: string;
            role: UserRole;
            referralCode: string;
        };
    }>;
    register(data: {
        name: string;
        email: string;
        password: string;
        phone: string;
        referralCode?: string;
    }): Promise<{
        id: string;
        name: string;
        email: string;
        role: UserRole;
        referralCode: string;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(token: string, newPassword: string): Promise<{
        message: string;
    }>;
    private generateReferralCode;
}
