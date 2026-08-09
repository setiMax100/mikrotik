import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Router } from './router.entity';
import { RoutersService } from './routers.service';
import { RoutersController } from './routers.controller';
import { CryptoService } from '../common/crypto.service';

@Module({
  imports: [TypeOrmModule.forFeature([Router])],
  controllers: [RoutersController],
  providers: [RoutersService, CryptoService],
  exports: [RoutersService],
})
export class RoutersModule {}
