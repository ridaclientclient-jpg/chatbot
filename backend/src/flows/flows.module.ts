import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FlowsController } from './flows.controller';
import { FlowsService } from './flows.service';

@Module({
  providers: [PrismaService, FlowsService],
  controllers: [FlowsController],
  exports: [FlowsService],
})
export class FlowsModule {}
