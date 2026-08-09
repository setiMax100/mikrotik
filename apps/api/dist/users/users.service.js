"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = tslib_1.__importStar(require("bcrypt"));
const user_entity_1 = require("./user.entity");
let UsersService = class UsersService {
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    async create(createUserDto) {
        const existing = await this.usersRepository.findOne({
            where: [{ email: createUserDto.email }, { phone: createUserDto.phone }],
        });
        if (existing) {
            throw new common_1.ConflictException('Email atau nomor telepon sudah terdaftar');
        }
        const referralCode = this.generateReferralCode();
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const user = this.usersRepository.create({
            name: createUserDto.name,
            email: createUserDto.email,
            password: hashedPassword,
            phone: createUserDto.phone,
            role: createUserDto.role || user_entity_1.UserRole.OWNER,
            referralCode,
            uplineId: createUserDto.uplineId,
        });
        return this.usersRepository.save(user);
    }
    async findByEmail(email) {
        return this.usersRepository.findOne({ where: { email }, relations: ['wallet', 'routers'] });
    }
    async findById(id) {
        return this.usersRepository.findOne({ where: { id }, relations: ['wallet', 'routers'] });
    }
    async findAll(page = 1, limit = 20) {
        const [users, total] = await this.usersRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            relations: ['wallet'],
        });
        return { users, total };
    }
    async approveUser(id) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException('User tidak ditemukan');
        user.isActive = true;
        return this.usersRepository.save(user);
    }
    async rejectUser(id) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException('User tidak ditemukan');
        user.isActive = false;
        return this.usersRepository.save(user);
    }
    async suspendUser(id) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException('User tidak ditemukan');
        user.isActive = false;
        return this.usersRepository.save(user);
    }
    async activateUser(id) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException('User tidak ditemukan');
        user.isActive = true;
        return this.usersRepository.save(user);
    }
    async findByReferralCode(code) {
        return this.usersRepository.findOne({ where: { referralCode: code } });
    }
    async getReferrals(userId) {
        return this.usersRepository.find({ where: { uplineId: userId } });
    }
    generateReferralCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = 'WIFI';
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map