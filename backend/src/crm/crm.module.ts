import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CrmController } from './crm.controller';
import { CrmService } from './crm.service';

@Module({
  providers: [PrismaService, CrmService],
  controllers: [CrmController],
})
export class CrmModule {}
