import { Router } from '../routers/router.entity';
import { Package } from '../packages/package.entity';
export declare enum VoucherStatus {
    UNUSED = "unused",
    ACTIVE = "active",
    EXPIRED = "expired"
}
export declare class Voucher {
    id: string;
    code: string;
    password: string;
    status: VoucherStatus;
    activatedAt?: Date;
    expiresAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    router: Router;
    routerId: string;
    package: Package;
    packageId: string;
}
