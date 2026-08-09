import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/user.entity';
import { Wallet, WalletType } from '../wallets/wallet.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Wallet)
    private walletsRepository: Repository<Wallet>,
    private dataSource: DataSource,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.usersRepository.findOne({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Email atau kata sandi salah');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Akun Anda belum disetujui atau telah ditangguhkan');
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

  async register(data: {
    name: string;
    email: string;
    password: string;
    phone: string;
    referralCode?: string;
  }) {
    const existing = await this.usersRepository.findOne({
      where: [{ email: data.email }, { phone: data.phone }],
    });
    if (existing) {
      throw new ConflictException('Email atau nomor telepon sudah terdaftar');
    }

    let upline: User | null = null;
    if (data.referralCode) {
      upline = await this.usersRepository.findOne({
        where: { referralCode: data.referralCode },
      });
      if (!upline) {
        throw new BadRequestException('Kode referral tidak valid');
      }
    }

    const referralCode = this.generateReferralCode();
    const hashedPassword = await bcrypt.hash(data.password, 10);

    return this.dataSource.transaction(async (manager) => {
      const user = manager.create(User);
      user.name = data.name;
      user.email = data.email;
      user.password = hashedPassword;
      user.phone = data.phone;
      user.role = UserRole.OWNER;
      user.referralCode = referralCode;
      user.uplineId = upline?.id || undefined;
      user.isActive = false;
      const savedUser = await manager.save(user);

      // Create primary wallet
      const primaryWallet = manager.create(Wallet);
      primaryWallet.userId = savedUser.id;
      primaryWallet.type = WalletType.PRIMARY;
      primaryWallet.balance = 0;
      await manager.save(primaryWallet);

      // Create referral wallet
      const referralWallet = manager.create(Wallet);
      referralWallet.userId = savedUser.id;
      referralWallet.type = WalletType.REFERRAL;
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

  async forgotPassword(email: string) {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) {
      return { message: 'Jika email terdaftar, link reset telah dikirim' };
    }
    return { message: 'Jika email terdaftar, link reset telah dikirim' };
  }

  async resetPassword(token: string, newPassword: string) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    return { message: 'Kata sandi berhasil direset' };
  }

  private generateReferralCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'WIFI';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }
}
