import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';

@Module({
  providers: [PrismaService, BillingService],
  controllers: [BillingController],
})
export class BillingModule {}
