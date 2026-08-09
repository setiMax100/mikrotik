import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/user.entity';
import { Wallet, WalletType } from '../wallets/wallet.entity';

async function seed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'wifihave_serylogo',
    entities: [User, Wallet],
    synchronize: true,
  });

  await dataSource.initialize();
  console.log('Connected to database');

  const userRepository = dataSource.getRepository(User);
  const walletRepository = dataSource.getRepository(Wallet);

  // Check if super admin already exists
  const existingAdmin = await userRepository.findOne({ where: { email: 'wifihaveserylogo@gmail.com' } });
  if (existingAdmin) {
    console.log('Super admin already exists, skipping seed');
    await dataSource.destroy();
    return;
  }

  // Create Super Admin
  const hashedPassword = await bcrypt.hash('serylogo123', 10);
  const superAdmin = userRepository.create({
    name: 'Sery Logo',
    email: 'wifihaveserylogo@gmail.com',
    phone: '085354527777',
    password: hashedPassword,
    role: UserRole.SUPERADMIN,
    referralCode: 'SERILOGO',
    isActive: true,
  } as any);
  const savedAdmin = (await userRepository.save(superAdmin)) as User[];

  // Create wallets for super admin
  await walletRepository.save({
    userId: savedAdmin[0].id,
    type: WalletType.PRIMARY,
    balance: 0,
  });
  await walletRepository.save({
    userId: savedAdmin[0].id,
    type: WalletType.REFERRAL,
    balance: 0,
  });

  // Create vendor account
  const vendorPassword = await bcrypt.hash('vendor123', 10);
  const vendor = userRepository.create({
    name: 'Vendor Wifihave',
    email: 'vendor@wifihave.com',
    phone: '085354527778',
    password: vendorPassword,
    role: UserRole.VENDOR,
    isActive: true,
  } as any);
  const savedVendor = (await userRepository.save(vendor)) as User[];
  await walletRepository.save({
    userId: savedVendor[0].id,
    type: WalletType.PRIMARY,
    balance: 0,
  });

  console.log('Seed completed:');
  console.log('- Super Admin: wifihaveserylogo@gmail.com / serylogo123');
  console.log('- Vendor: vendor@wifihave.com / vendor123');
  console.log('- Referral Code: SERILOGO');

  await dataSource.destroy();
}

seed()
  .then(() => console.log('Done'))
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  });
