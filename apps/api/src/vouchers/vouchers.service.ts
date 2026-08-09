import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Voucher, VoucherStatus } from './voucher.entity';

@Injectable()
export class VouchersService {
  constructor(
    @InjectRepository(Voucher)
    private vouchersRepository: Repository<Voucher>,
  ) {}

  async generate(routerId: string, packageId: string, quantity: number = 10) {
    const vouchers: Voucher[] = [];
    const prefix = 'VCH';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

    for (let i = 0; i < quantity; i++) {
      const code = prefix + '-' + Array.from({ length: 6 }, () =>
        chars.charAt(Math.floor(Math.random() * chars.length))
      ).join('');

      const voucher = this.vouchersRepository.create({
        code,
        password: code,
        routerId,
        packageId,
        status: VoucherStatus.UNUSED,
      });
      vouchers.push(voucher);
    }

    return this.vouchersRepository.save(vouchers);
  }

  async findByRouter(routerId: string, status?: VoucherStatus) {
    const where: any = { routerId };
    if (status) where.status = status;
    return this.vouchersRepository.find({ where });
  }

  async findOne(id: string) {
    const voucher = await this.vouchersRepository.findOne({
      where: { id },
      relations: ['router', 'package'],
    });
    if (!voucher) throw new NotFoundException('Voucher tidak ditemukan');
    return voucher;
  }

  async updateStatus(id: string, status: VoucherStatus, activatedAt?: Date) {
    const voucher = await this.findOne(id);
    voucher.status = status;
    if (activatedAt) voucher.activatedAt = activatedAt;
    return this.vouchersRepository.save(voucher);
  }
}
