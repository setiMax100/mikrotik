import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { VouchersService } from './vouchers.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';

@Controller('vouchers')
@UseGuards(JwtAuthGuard, RolesGuard)
export class VouchersController {
  constructor(private readonly vouchersService: VouchersService) {}

  @Post('generate')
  @Roles(UserRole.OWNER)
  generate(@Body() body: { routerId: string; packageId: string; quantity?: number }) {
    return this.vouchersService.generate(body.routerId, body.packageId, body.quantity);
  }

  @Get('router/:routerId')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findByRouter(
    @Param('routerId') routerId: string,
    @Query('status') status?: string,
  ) {
    return this.vouchersService.findByRouter(routerId, status as any);
  }

  @Get(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findOne(@Param('id') id: string) {
    return this.vouchersService.findOne(id);
  }
}
