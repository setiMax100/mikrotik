import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Headers,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';

@Controller('transactions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  @Roles(UserRole.OWNER)
  create(@Body() body: { amount: number; routerId: string; packageId: string }) {
    return this.transactionsService.create(body.amount, body.routerId, body.packageId);
  }

  @Get()
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  findAll(@Query('page') page = '1', @Query('limit') limit = '20') {
    return this.transactionsService.findAll(parseInt(page), parseInt(limit));
  }

  @Get('router/:routerId')
  @Roles(UserRole.OWNER)
  findByRouter(
    @Param('routerId') routerId: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.transactionsService.findByRouter(routerId, parseInt(page), parseInt(limit));
  }

  @Get(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findOne(@Param('id') id: string) {
    return this.transactionsService.findOne(id);
  }

  @Post(':id/webhook')
  @HttpCode(HttpStatus.OK)
  async handleWebhook(
    @Param('id') id: string,
    @Body() webhookData: any,
    @Headers('x-midtrans-notification') notificationType: string,
  ) {
    // Handle Midtrans/Xendit webhook
    // TODO: Verify webhook signature
    let status: any = webhookData.transaction_status;

    if (status === 'capture' || status === 'settlement') {
      status = 'success';
    } else if (status === 'deny' || status === 'cancel' || status === 'expire') {
      status = 'failed';
    } else if (status === 'pending') {
      status = 'pending';
    }

    return this.transactionsService.updateStatus(id, status);
  }
}
