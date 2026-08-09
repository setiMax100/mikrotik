import { Repository } from 'typeorm';
import { Voucher, VoucherStatus } from './voucher.entity';
export declare class VouchersService {
    private vouchersRepository;
    constructor(vouchersRepository: Repository<Voucher>);
    generate(routerId: string, packageId: string, quantity?: number): Promise<Voucher[]>;
    findByRouter(routerId: string, status?: VoucherStatus): Promise<Voucher[]>;
    findOne(id: string): Promise<Voucher>;
    updateStatus(id: string, status: VoucherStatus, activatedAt?: Date): Promise<Voucher>;
}
