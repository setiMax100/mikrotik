import { User } from '../users/user.entity';
export declare class Router {
    id: string;
    name: string;
    ipAddress: string;
    apiPort: number;
    username: string;
    password: string;
    status: 'online' | 'offline';
    lastSync?: Date;
    createdAt: Date;
    updatedAt: Date;
    owner: User;
    ownerId: string;
}
