import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Router } from './router.entity';
import { CryptoService } from '../common/crypto.service';

@Injectable()
export class RoutersService {
  constructor(
    @InjectRepository(Router)
    private routersRepository: Repository<Router>,
    private cryptoService: CryptoService,
  ) {}

  async create(ownerId: string, data: {
    name: string;
    ipAddress: string;
    apiPort: number;
    username: string;
    password: string;
  }) {
    const encryptedPassword = this.cryptoService.encrypt(data.password);
    const router = this.routersRepository.create({
      ...data,
      password: encryptedPassword,
      ownerId,
    });
    return this.routersRepository.save(router);
  }

  async findAll(ownerId?: string, role?: string) {
    if (role === 'owner' && ownerId) {
      return this.routersRepository.find({
        where: { ownerId },
        relations: ['packages'],
      });
    }
    return this.routersRepository.find({
      relations: ['owner'],
    });
  }

  async findOne(id: string, ownerId?: string, role?: string) {
    const router = await this.routersRepository.findOne({
      where: { id },
      relations: ['packages', 'vouchers'],
    });
    if (!router) throw new NotFoundException('Router tidak ditemukan');

    if (role === 'owner' && router.ownerId !== ownerId) {
      throw new ForbiddenException('Akses ditolak');
    }

    // Decrypt password for display
    router.password = this.cryptoService.decrypt(router.password);
    return router;
  }

  async update(id: string, ownerId: string, role: string, data: Partial<Router>) {
    const router = await this.findOne(id, ownerId, role);

    if (data.password) {
      data.password = this.cryptoService.encrypt(data.password);
    }

    Object.assign(router, data);
    return this.routersRepository.save(router);
  }

  async remove(id: string, ownerId: string, role: string) {
    const router = await this.findOne(id, ownerId, role);
    await this.routersRepository.remove(router);
    return { message: 'Router berhasil dihapus' };
  }

  async ping(routerId: string) {
    const router = await this.routersRepository.findOne({ where: { id: routerId } });
    if (!router) throw new NotFoundException('Router tidak ditemukan');

    // Simulate ping - in production, use actual ICMP ping
    const isOnline = Math.random() > 0.2; // Mock

    router.status = isOnline ? 'online' : 'offline';
    router.lastSync = isOnline ? new Date() : router.lastSync;
    await this.routersRepository.save(router);

    return { status: router.status, lastSync: router.lastSync };
  }

  async getDecryptedCredentials(id: string) {
    const router = await this.routersRepository.findOne({ where: { id } });
    if (!router) throw new NotFoundException('Router tidak ditemukan');

    return {
      ipAddress: router.ipAddress,
      apiPort: router.apiPort,
      username: router.username,
      password: this.cryptoService.decrypt(router.password),
    };
  }
}
