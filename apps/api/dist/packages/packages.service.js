"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackagesService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const package_entity_1 = require("./package.entity");
let PackagesService = class PackagesService {
    constructor(packagesRepository) {
        this.packagesRepository = packagesRepository;
    }
    async create(routerId, data) {
        const pkg = this.packagesRepository.create({ ...data, routerId });
        return this.packagesRepository.save(pkg);
    }
    async findByRouter(routerId) {
        return this.packagesRepository.find({ where: { routerId } });
    }
    async findOne(id) {
        const pkg = await this.packagesRepository.findOne({ where: { id } });
        if (!pkg)
            throw new common_1.NotFoundException('Paket tidak ditemukan');
        return pkg;
    }
    async update(id, data) {
        const pkg = await this.findOne(id);
        Object.assign(pkg, data);
        return this.packagesRepository.save(pkg);
    }
    async remove(id) {
        const pkg = await this.findOne(id);
        await this.packagesRepository.remove(pkg);
        return { message: 'Paket berhasil dihapus' };
    }
};
exports.PackagesService = PackagesService;
exports.PackagesService = PackagesService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(package_entity_1.Package)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository])
], PackagesService);
//# sourceMappingURL=packages.service.js.map