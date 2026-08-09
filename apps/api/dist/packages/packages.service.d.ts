import { Repository } from 'typeorm';
import { Package } from './package.entity';
export declare class PackagesService {
    private packagesRepository;
    constructor(packagesRepository: Repository<Package>);
    create(routerId: string, data: {
        name: string;
        price: number;
        durationMinutes: number;
        bandwidthLimit: string;
    }): Promise<Package>;
    findByRouter(routerId: string): Promise<Package[]>;
    findOne(id: string): Promise<Package>;
    update(id: string, data: Partial<Package>): Promise<Package>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
