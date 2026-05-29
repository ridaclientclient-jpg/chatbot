import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TenantsService } from './tenants.service';
import { TenantsController } from './tenants.controller';

@Module({
  providers: [PrismaService, TenantsService],
  controllers: [TenantsController],
  exports: [TenantsService],
})
export class TenantsModule {}
