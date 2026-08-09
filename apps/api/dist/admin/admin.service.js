"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../users/user.entity");
const router_entity_1 = require("../routers/router.entity");
const transaction_entity_1 = require("../transactions/transaction.entity");
let AdminService = class AdminService {
    constructor(usersRepository, routersRepository, transactionsRepository) {
        this.usersRepository = usersRepository;
        this.routersRepository = routersRepository;
        this.transactionsRepository = transactionsRepository;
    }
    async getDashboardStats() {
        const [totalOwners, totalRouters, totalTransactions, todayTransactions] = await Promise.all([
            this.usersRepository.count({ where: { role: user_entity_1.UserRole.OWNER } }),
            this.routersRepository.count(),
            this.transactionsRepository.count(),
            this.transactionsRepository.count({
                where: {
                    status: transaction_entity_1.TransactionStatus.SUCCESS,
                    createdAt: new Date(new Date().setHours(0, 0, 0, 0)),
                },
            }),
        ]);
        const onlineRouters = await this.routersRepository.count({ where: { status: 'online' } });
        const offlineRouters = totalRouters - onlineRouters;
        const todayRevenue = await this.transactionsRepository
            .createQueryBuilder('tx')
            .select('SUM(tx.amount)', 'total')
            .where('tx.status = :status', { status: transaction_entity_1.TransactionStatus.SUCCESS })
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
            where: { role: user_entity_1.UserRole.OWNER },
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
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(router_entity_1.Router)),
    tslib_1.__param(2, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AdminService);
//# sourceMappingURL=admin.service.js.map