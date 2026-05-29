import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OpenaiService } from '../openai/openai.service';

@Injectable()
export class KnowledgeService {
  constructor(private prisma: PrismaService, private openaiService: OpenaiService) {}

  async list(tenantId: string) {
    return this.prisma.knowledgeDocument.findMany({ where: { tenantId }, orderBy: { updatedAt: 'desc' } });
  }

  async create(tenantId: string, data: { title: string; source: string; content: string; metadata?: any }) {
    return this.prisma.knowledgeDocument.create({
      data: {
        tenantId,
        title: data.title,
        source: data.source,
        content: data.content,
        metadata: data.metadata || {},
      },
    });
  }

  async answer(tenantId: string, question: string) {
    const docs = await this.prisma.knowledgeDocument.findMany({ where: { tenantId }, take: 5 });
    const context = docs.map((doc) => `- ${doc.title}: ${doc.content}`).join('\n');
    const response = await this.openaiService.createChatCompletion({
      tenantId,
      messages: [
        { role: 'system', content: 'Eres un asistente que utiliza información del negocio para responder con precisión y evitar inventar datos.' },
        { role: 'user', content: `Contexto:\n${context}\n\nPregunta: ${question}` },
      ],
    });
    return { answer: response };
  }
}
