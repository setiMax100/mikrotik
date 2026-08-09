import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';
import { WalletType } from './wallet.entity';
import { WithdrawalStatus } from './withdrawal.entity';

@Controller('wallets')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Get('primary')
  @Roles(UserRole.OWNER)
  getPrimaryWallet(@Query('user') user: User) {
    return this.walletsService.getPrimaryWallet(user.id);
  }

  @Get('referral')
  @Roles(UserRole.OWNER)
  getReferralWallet(@Query('user') user: User) {
    return this.walletsService.getReferralWallet(user.id);
  }

  @Get('primary/mutations')
  @Roles(UserRole.OWNER)
  getPrimaryMutations(
    @Query('user') user: User,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.walletsService.getMutations(user.id, WalletType.PRIMARY, parseInt(page), parseInt(limit));
  }

  @Get('referral/mutations')
  @Roles(UserRole.OWNER)
  getReferralMutations(
    @Query('user') user: User,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.walletsService.getMutations(user.id, WalletType.REFERRAL, parseInt(page), parseInt(limit));
  }

  @Post('withdrawal')
  @Roles(UserRole.OWNER)
  createWithdrawal(
    @Body('user') user: User,
    @Body() body: {
      amount: number;
      walletType: WalletType;
      accountNumber: string;
      accountName: string;
      bankName: string;
    },
  ) {
    return this.walletsService.createWithdrawal(
      user.id,
      body.amount,
      body.walletType,
      { number: body.accountNumber, name: body.accountName, bank: body.bankName },
    );
  }

  @Get('withdrawals')
  @Roles(UserRole.OWNER)
  async getWithdrawals(@Query('user') user: User) {
    const wallet = await this.walletsService.getPrimaryWallet(user.id);
    return this.walletsService.getWithdrawals(wallet.id);
  }

  @Post('withdrawals/:id/approve')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  approveWithdrawal(@Param('id') id: string) {
    return this.walletsService.processWithdrawal(id, 'approved');
  }

  @Post('withdrawals/:id/reject')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  rejectWithdrawal(@Param('id') id: string) {
    return this.walletsService.processWithdrawal(id, 'rejected');
  }
}
