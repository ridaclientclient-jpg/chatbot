import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FaqsController } from './faqs.controller';
import { FaqsService } from './faqs.service';

@Module({
  providers: [PrismaService, FaqsService],
  controllers: [FaqsController],
})
export class FaqsModule {}
