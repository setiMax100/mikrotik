import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role?: UserRole;
    uplineId?: string;
  }): Promise<User> {
    const existing = await this.usersRepository.findOne({
      where: [{ email: createUserDto.email }, { phone: createUserDto.phone }],
    });
    if (existing) {
      throw new ConflictException('Email atau nomor telepon sudah terdaftar');
    }

    const referralCode = this.generateReferralCode();
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = this.usersRepository.create({
      name: createUserDto.name,
      email: createUserDto.email,
      password: hashedPassword,
      phone: createUserDto.phone,
      role: createUserDto.role || UserRole.OWNER,
      referralCode,
      uplineId: createUserDto.uplineId,
    });

    return this.usersRepository.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email }, relations: ['wallet', 'routers'] });
  }

  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id }, relations: ['wallet', 'routers'] });
  }

  async findAll(page = 1, limit = 20): Promise<{ users: User[]; total: number }> {
    const [users, total] = await this.usersRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      relations: ['wallet'],
    });
    return { users, total };
  }

  async approveUser(id: string): Promise<User> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User tidak ditemukan');
    user.isActive = true;
    return this.usersRepository.save(user);
  }

  async rejectUser(id: string): Promise<User> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User tidak ditemukan');
    user.isActive = false;
    return this.usersRepository.save(user);
  }

  async suspendUser(id: string): Promise<User> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User tidak ditemukan');
    user.isActive = false;
    return this.usersRepository.save(user);
  }

  async activateUser(id: string): Promise<User> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User tidak ditemukan');
    user.isActive = true;
    return this.usersRepository.save(user);
  }

  async findByReferralCode(code: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { referralCode: code } });
  }

  async getReferrals(userId: string): Promise<User[]> {
    return this.usersRepository.find({ where: { uplineId: userId } });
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
