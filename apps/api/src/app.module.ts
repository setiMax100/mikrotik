import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

// Modules
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RoutersModule } from './routers/routers.module';
import { PackagesModule } from './packages/packages.module';
import { VouchersModule } from './vouchers/vouchers.module';
import { TransactionsModule } from './transactions/transactions.module';
import { WalletsModule } from './wallets/wallets.module';
import { NotificationsModule } from './notifications/notifications.module';
import { MikrotikModule } from './mikrotik/mikrotik.module';
import { AdminModule } from './admin/admin.module';
import { SecurityModule } from './security/security.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'wifihave.db',
      autoLoadEntities: true,
      synchronize: true,
      logging: ['error', 'warn'],
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'wifihave-serylogo-secret-key-change-in-production',
      signOptions: { expiresIn: '7d' },
    }),
    AuthModule,
    UsersModule,
    RoutersModule,
    PackagesModule,
    VouchersModule,
    TransactionsModule,
    WalletsModule,
    NotificationsModule,
    MikrotikModule,
    AdminModule,
    SecurityModule,
  ],
})
export class AppModule {}
