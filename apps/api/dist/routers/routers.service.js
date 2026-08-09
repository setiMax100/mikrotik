"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutersService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const router_entity_1 = require("./router.entity");
const crypto_service_1 = require("../common/crypto.service");
let RoutersService = class RoutersService {
    constructor(routersRepository, cryptoService) {
        this.routersRepository = routersRepository;
        this.cryptoService = cryptoService;
    }
    async create(ownerId, data) {
        const encryptedPassword = this.cryptoService.encrypt(data.password);
        const router = this.routersRepository.create({
            ...data,
            password: encryptedPassword,
            ownerId,
        });
        return this.routersRepository.save(router);
    }
    async findAll(ownerId, role) {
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
    async findOne(id, ownerId, role) {
        const router = await this.routersRepository.findOne({
            where: { id },
            relations: ['packages', 'vouchers'],
        });
        if (!router)
            throw new common_1.NotFoundException('Router tidak ditemukan');
        if (role === 'owner' && router.ownerId !== ownerId) {
            throw new common_1.ForbiddenException('Akses ditolak');
        }
        // Decrypt password for display
        router.password = this.cryptoService.decrypt(router.password);
        return router;
    }
    async update(id, ownerId, role, data) {
        const router = await this.findOne(id, ownerId, role);
        if (data.password) {
            data.password = this.cryptoService.encrypt(data.password);
        }
        Object.assign(router, data);
        return this.routersRepository.save(router);
    }
    async remove(id, ownerId, role) {
        const router = await this.findOne(id, ownerId, role);
        await this.routersRepository.remove(router);
        return { message: 'Router berhasil dihapus' };
    }
    async ping(routerId) {
        const router = await this.routersRepository.findOne({ where: { id: routerId } });
        if (!router)
            throw new common_1.NotFoundException('Router tidak ditemukan');
        // Simulate ping - in production, use actual ICMP ping
        const isOnline = Math.random() > 0.2; // Mock
        router.status = isOnline ? 'online' : 'offline';
        router.lastSync = isOnline ? new Date() : router.lastSync;
        await this.routersRepository.save(router);
        return { status: router.status, lastSync: router.lastSync };
    }
    async getDecryptedCredentials(id) {
        const router = await this.routersRepository.findOne({ where: { id } });
        if (!router)
            throw new common_1.NotFoundException('Router tidak ditemukan');
        return {
            ipAddress: router.ipAddress,
            apiPort: router.apiPort,
            username: router.username,
            password: this.cryptoService.decrypt(router.password),
        };
    }
};
exports.RoutersService = RoutersService;
exports.RoutersService = RoutersService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(router_entity_1.Router)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository,
        crypto_service_1.CryptoService])
], RoutersService);
//# sourceMappingURL=routers.service.js.map