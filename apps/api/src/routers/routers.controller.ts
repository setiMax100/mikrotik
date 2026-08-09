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
import { RoutersService } from './routers.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';

@Controller('routers')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RoutersController {
  constructor(private readonly routersService: RoutersService) {}

  @Post()
  @Roles(UserRole.OWNER)
  create(@Body() body: {
    name: string;
    ipAddress: string;
    apiPort: number;
    username: string;
    password: string;
  }, @Body('user') user: User) {
    return this.routersService.create(user.id, body);
  }

  @Get()
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findAll(@Query('user') user: User) {
    return this.routersService.findAll(user.id, user.role);
  }

  @Get(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findOne(@Param('id') id: string, @Query('user') user: User) {
    return this.routersService.findOne(id, user.id, user.role);
  }

  @Patch(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  update(
    @Param('id') id: string,
    @Body() body: { name?: string; ipAddress?: string; apiPort?: number; username?: string; password?: string },
    @Query('user') user: User,
  ) {
    return this.routersService.update(id, user.id, user.role, body);
  }

  @Delete(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  remove(@Param('id') id: string, @Query('user') user: User) {
    return this.routersService.remove(id, user.id, user.role);
  }

  @Post(':id/ping')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  ping(@Param('id') id: string) {
    return this.routersService.ping(id);
  }
}
