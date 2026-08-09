"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = tslib_1.__importStar(require("bcrypt"));
const user_entity_1 = require("../users/user.entity");
const wallet_entity_1 = require("../wallets/wallet.entity");
let AuthService = class AuthService {
    constructor(usersRepository, walletsRepository, dataSource, jwtService) {
        this.usersRepository = usersRepository;
        this.walletsRepository = walletsRepository;
        this.dataSource = dataSource;
        this.jwtService = jwtService;
    }
    async login(email, password) {
        const user = await this.usersRepository.findOne({ where: { email } });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new common_1.UnauthorizedException('Email atau kata sandi salah');
        }
        if (!user.isActive) {
            throw new common_1.UnauthorizedException('Akun Anda belum disetujui atau telah ditangguhkan');
        }
        const payload = { sub: user.id, email: user.email, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                referralCode: user.referralCode,
            },
        };
    }
    async register(data) {
        const existing = await this.usersRepository.findOne({
            where: [{ email: data.email }, { phone: data.phone }],
        });
        if (existing) {
            throw new common_1.ConflictException('Email atau nomor telepon sudah terdaftar');
        }
        let upline = null;
        if (data.referralCode) {
            upline = await this.usersRepository.findOne({
                where: { referralCode: data.referralCode },
            });
            if (!upline) {
                throw new common_1.BadRequestException('Kode referral tidak valid');
            }
        }
        const referralCode = this.generateReferralCode();
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return this.dataSource.transaction(async (manager) => {
            const user = manager.create(user_entity_1.User);
            user.name = data.name;
            user.email = data.email;
            user.password = hashedPassword;
            user.phone = data.phone;
            user.role = user_entity_1.UserRole.OWNER;
            user.referralCode = referralCode;
            user.uplineId = upline?.id || undefined;
            user.isActive = false;
            const savedUser = await manager.save(user);
            // Create primary wallet
            const primaryWallet = manager.create(wallet_entity_1.Wallet);
            primaryWallet.userId = savedUser.id;
            primaryWallet.type = wallet_entity_1.WalletType.PRIMARY;
            primaryWallet.balance = 0;
            await manager.save(primaryWallet);
            // Create referral wallet
            const referralWallet = manager.create(wallet_entity_1.Wallet);
            referralWallet.userId = savedUser.id;
            referralWallet.type = wallet_entity_1.WalletType.REFERRAL;
            referralWallet.balance = 0;
            await manager.save(referralWallet);
            return {
                id: savedUser.id,
                name: savedUser.name,
                email: savedUser.email,
                role: savedUser.role,
                referralCode: savedUser.referralCode,
            };
        });
    }
    async forgotPassword(email) {
        const user = await this.usersRepository.findOne({ where: { email } });
        if (!user) {
            return { message: 'Jika email terdaftar, link reset telah dikirim' };
        }
        return { message: 'Jika email terdaftar, link reset telah dikirim' };
    }
    async resetPassword(token, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        return { message: 'Kata sandi berhasil direset' };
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
exports.AuthService = AuthService;
exports.AuthService = AuthService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    tslib_1.__param(1, (0, typeorm_1.InjectRepository)(wallet_entity_1.Wallet)),
    tslib_1.__metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map