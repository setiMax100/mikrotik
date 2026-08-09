import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { User, UserRole } from './user.entity';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async findAll(@Query('page') page = '1', @Query('limit') limit = '20') {
    return this.usersService.findAll(parseInt(page), parseInt(limit));
  }

  @Get(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  async findOne(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Post(':id/approve')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async approve(@Param('id') id: string) {
    return this.usersService.approveUser(id);
  }

  @Post(':id/reject')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async reject(@Param('id') id: string) {
    return this.usersService.rejectUser(id);
  }

  @Post(':id/suspend')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async suspend(@Param('id') id: string) {
    return this.usersService.suspendUser(id);
  }

  @Post(':id/activate')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  async activate(@Param('id') id: string) {
    return this.usersService.activateUser(id);
  }

  @Get(':id/referrals')
  @Roles(UserRole.OWNER)
  async getReferrals(@Param('id') id: string) {
    return this.usersService.getReferrals(id);
  }
}
