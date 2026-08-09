import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './package.entity';

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(Package)
    private packagesRepository: Repository<Package>,
  ) {}

  async create(routerId: string, data: {
    name: string;
    price: number;
    durationMinutes: number;
    bandwidthLimit: string;
  }) {
    const pkg = this.packagesRepository.create({ ...data, routerId });
    return this.packagesRepository.save(pkg);
  }

  async findByRouter(routerId: string) {
    return this.packagesRepository.find({ where: { routerId } });
  }

  async findOne(id: string) {
    const pkg = await this.packagesRepository.findOne({ where: { id } });
    if (!pkg) throw new NotFoundException('Paket tidak ditemukan');
    return pkg;
  }

  async update(id: string, data: Partial<Package>) {
    const pkg = await this.findOne(id);
    Object.assign(pkg, data);
    return this.packagesRepository.save(pkg);
  }

  async remove(id: string) {
    const pkg = await this.findOne(id);
    await this.packagesRepository.remove(pkg);
    return { message: 'Paket berhasil dihapus' };
  }
}
