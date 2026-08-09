import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard/stats')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async getStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('owners')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async getOwners() {
    return this.adminService.getOwnerStats();
  }

  @Get('routers')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async getRouters() {
    return this.adminService.getRouterStats();
  }

  @Get('transactions/stats')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async getTransactionStats() {
    return this.adminService.getTransactionStats();
  }
}
