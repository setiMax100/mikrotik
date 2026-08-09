import { VouchersService } from './vouchers.service';
export declare class VouchersController {
    private readonly vouchersService;
    constructor(vouchersService: VouchersService);
    generate(body: {
        routerId: string;
        packageId: string;
        quantity?: number;
    }): Promise<import("./voucher.entity").Voucher[]>;
    findByRouter(routerId: string, status?: string): Promise<import("./voucher.entity").Voucher[]>;
    findOne(id: string): Promise<import("./voucher.entity").Voucher>;
}
