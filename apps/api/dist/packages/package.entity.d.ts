import { Router } from '../routers/router.entity';
export declare class Package {
    id: string;
    name: string;
    price: number;
    durationMinutes: number;
    bandwidthLimit: string;
    createdAt: Date;
    updatedAt: Date;
    router: Router;
    routerId: string;
}
