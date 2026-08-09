import { RoutersService } from './routers.service';
import { User } from '../users/user.entity';
export declare class RoutersController {
    private readonly routersService;
    constructor(routersService: RoutersService);
    create(body: {
        name: string;
        ipAddress: string;
        apiPort: number;
        username: string;
        password: string;
    }, user: User): Promise<import("./router.entity").Router>;
    findAll(user: User): Promise<import("./router.entity").Router[]>;
    findOne(id: string, user: User): Promise<import("./router.entity").Router>;
    update(id: string, body: {
        name?: string;
        ipAddress?: string;
        apiPort?: number;
        username?: string;
        password?: string;
    }, user: User): Promise<import("./router.entity").Router>;
    remove(id: string, user: User): Promise<{
        message: string;
    }>;
    ping(id: string): Promise<{
        status: "offline" | "online";
        lastSync: Date;
    }>;
}
