import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AudioService } from './audio.service';
import { AudioController } from './audio.controller';

@Module({
  providers: [PrismaService, AudioService],
  controllers: [AudioController],
  exports: [AudioService],
})
export class AudioModule {}
