import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { KnowledgeController } from './knowledge.controller';
import { KnowledgeService } from './knowledge.service';
import { OpenaiModule } from '../openai/openai.module';

@Module({
  imports: [OpenaiModule],
  providers: [PrismaService, KnowledgeService],
  controllers: [KnowledgeController],
})
export class KnowledgeModule {}
