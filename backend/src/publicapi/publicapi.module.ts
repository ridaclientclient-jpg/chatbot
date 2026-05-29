import { Module } from '@nestjs/common';
import { PublicApiController } from './publicapi.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [PrismaService],
  controllers: [PublicApiController],
})
export class PublicApiModule {}
