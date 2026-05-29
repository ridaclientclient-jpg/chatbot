import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WhitelabelService } from './whitelabel.service';
import { WhitelabelController } from './whitelabel.controller';

@Module({
  providers: [PrismaService, WhitelabelService],
  controllers: [WhitelabelController],
  exports: [WhitelabelService],
})
export class WhitelabelModule {}
