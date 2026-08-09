import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    create(createUserDto: {
        name: string;
        email: string;
        password: string;
        phone?: string;
        role?: UserRole;
        uplineId?: string;
    }): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    findAll(page?: number, limit?: number): Promise<{
        users: User[];
        total: number;
    }>;
    approveUser(id: string): Promise<User>;
    rejectUser(id: string): Promise<User>;
    suspendUser(id: string): Promise<User>;
    activateUser(id: string): Promise<User>;
    findByReferralCode(code: string): Promise<User | null>;
    getReferrals(userId: string): Promise<User[]>;
    private generateReferralCode;
}
