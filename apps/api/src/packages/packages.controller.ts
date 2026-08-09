import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { PackagesService } from './packages.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';

@Controller('packages')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Post()
  @Roles(UserRole.OWNER)
  create(@Body() body: {
    routerId: string;
    name: string;
    price: number;
    durationMinutes: number;
    bandwidthLimit: string;
  }) {
    return this.packagesService.create(body.routerId, body);
  }

  @Get('router/:routerId')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findByRouter(@Param('routerId') routerId: string) {
    return this.packagesService.findByRouter(routerId);
  }

  @Get(':id')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.OWNER)
  findOne(@Param('id') id: string) {
    return this.packagesService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.OWNER)
  update(@Param('id') id: string, @Body() body: { name?: string; price?: number; durationMinutes?: number; bandwidthLimit?: string }) {
    return this.packagesService.update(id, body);
  }

  @Delete(':id')
  @Roles(UserRole.OWNER)
  remove(@Param('id') id: string) {
    return this.packagesService.remove(id);
  }
}
