import {
  Controller,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { MikrotikService } from './mikrotik.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';

@Controller('mikrotik')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MikrotikController {
  constructor(private readonly mikrotikService: MikrotikService) {}

  @Post('sync/offline-logs')
  @Roles(UserRole.OWNER)
  syncOfflineLogs(
    @Param('routerId') routerId: string,
    @Body() body: { logs: any[] },
  ) {
    return this.mikrotikService.syncOfflineLogs(routerId, body.logs);
  }

  @Post('status/:routerId')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  checkStatus(@Param('routerId') routerId: string) {
    return this.mikrotikService.checkRouterStatus(routerId);
  }

  @Post('voucher/:voucherId/activate')
  @Roles(UserRole.OWNER)
  activateVoucher(@Param('voucherId') voucherId: string) {
    return this.mikrotikService.activateVoucher(voucherId);
  }

  @Post('transaction/:transactionId/process')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  processTransaction(@Param('transactionId') transactionId: string) {
    return this.mikrotikService.processTransaction(transactionId);
  }
}
