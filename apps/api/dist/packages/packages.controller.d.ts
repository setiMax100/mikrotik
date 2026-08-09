import { PackagesService } from './packages.service';
export declare class PackagesController {
    private readonly packagesService;
    constructor(packagesService: PackagesService);
    create(body: {
        routerId: string;
        name: string;
        price: number;
        durationMinutes: number;
        bandwidthLimit: string;
    }): Promise<import("./package.entity").Package>;
    findByRouter(routerId: string): Promise<import("./package.entity").Package[]>;
    findOne(id: string): Promise<import("./package.entity").Package>;
    update(id: string, body: {
        name?: string;
        price?: number;
        durationMinutes?: number;
        bandwidthLimit?: string;
    }): Promise<import("./package.entity").Package>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
