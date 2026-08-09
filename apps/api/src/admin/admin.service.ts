import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../users/user.entity';
import { Router } from '../routers/router.entity';
import { Transaction, TransactionStatus } from '../transactions/transaction.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Router)
    private routersRepository: Repository<Router>,
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
  ) {}

  async getDashboardStats() {
    const [totalOwners, totalRouters, totalTransactions, todayTransactions] = await Promise.all([
      this.usersRepository.count({ where: { role: UserRole.OWNER } }),
      this.routersRepository.count(),
      this.transactionsRepository.count(),
      this.transactionsRepository.count({
        where: {
          status: TransactionStatus.SUCCESS,
          createdAt: new Date(new Date().setHours(0, 0, 0, 0)),
        },
      }),
    ]);

    const onlineRouters = await this.routersRepository.count({ where: { status: 'online' } });
    const offlineRouters = totalRouters - onlineRouters;

    const todayRevenue = await this.transactionsRepository
      .createQueryBuilder('tx')
      .select('SUM(tx.amount)', 'total')
      .where('tx.status = :status', { status: TransactionStatus.SUCCESS })
      .andWhere('tx.createdAt >= :today', { today: new Date(new Date().setHours(0, 0, 0, 0)) })
      .getRawOne();

    return {
      totalOwners,
      totalRouters,
      onlineRouters,
      offlineRouters,
      totalTransactions,
      todayTransactions,
      todayRevenue: todayRevenue?.total || 0,
    };
  }

  async getOwnerStats() {
    const owners = await this.usersRepository.find({
      where: { role: UserRole.OWNER },
      order: { createdAt: 'DESC' },
      take: 10,
    });

    return owners.map((owner) => ({
      id: owner.id,
      name: owner.name,
      email: owner.email,
      phone: owner.phone,
      referralCode: owner.referralCode,
      isActive: owner.isActive,
      createdAt: owner.createdAt,
    }));
  }

  async getRouterStats() {
    const routers = await this.routersRepository.find({
      order: { status: 'ASC' },
    });

    return routers.map((router) => ({
      id: router.id,
      name: router.name,
      ipAddress: router.ipAddress,
      status: router.status,
      lastSync: router.lastSync,
      ownerId: router.ownerId,
    }));
  }

  async getTransactionStats() {
    const stats = await this.transactionsRepository
      .createQueryBuilder('tx')
      .select('tx.status', 'status')
      .addSelect('COUNT(tx.id)', 'count')
      .addSelect('SUM(tx.amount)', 'total')
      .groupBy('tx.status')
      .getRawMany();

    return stats;
  }
}
