import { Repository } from 'typeorm';
import { Router } from './router.entity';
import { CryptoService } from '../common/crypto.service';
export declare class RoutersService {
    private routersRepository;
    private cryptoService;
    constructor(routersRepository: Repository<Router>, cryptoService: CryptoService);
    create(ownerId: string, data: {
        name: string;
        ipAddress: string;
        apiPort: number;
        username: string;
        password: string;
    }): Promise<Router>;
    findAll(ownerId?: string, role?: string): Promise<Router[]>;
    findOne(id: string, ownerId?: string, role?: string): Promise<Router>;
    update(id: string, ownerId: string, role: string, data: Partial<Router>): Promise<Router>;
    remove(id: string, ownerId: string, role: string): Promise<{
        message: string;
    }>;
    ping(routerId: string): Promise<{
        status: "offline" | "online";
        lastSync: Date;
    }>;
    getDecryptedCredentials(id: string): Promise<{
        ipAddress: string;
        apiPort: number;
        username: string;
        password: string;
    }>;
}
