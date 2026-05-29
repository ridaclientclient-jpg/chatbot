import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AutomationsController } from './automations.controller';
import { AutomationsService } from './automations.service';

@Module({
  providers: [PrismaService, AutomationsService],
  controllers: [AutomationsController],
  exports: [AutomationsService],
})
export class AutomationsModule {}
