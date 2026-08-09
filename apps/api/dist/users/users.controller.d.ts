import { UsersService } from './users.service';
import { User } from './user.entity';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(page?: string, limit?: string): Promise<{
        users: User[];
        total: number;
    }>;
    findOne(id: string): Promise<User>;
    approve(id: string): Promise<User>;
    reject(id: string): Promise<User>;
    suspend(id: string): Promise<User>;
    activate(id: string): Promise<User>;
    getReferrals(id: string): Promise<User[]>;
}
