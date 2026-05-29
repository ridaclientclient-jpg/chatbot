import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FaqsService {
  constructor(private prisma: PrismaService) {}

  async list(tenantId: string) {
    return this.prisma.fAQ.findMany({ where: { tenantId }, orderBy: { updatedAt: 'desc' } });
  }

  async create(tenantId: string, data: { question: string; answer: string; intent?: string }) {
    return this.prisma.fAQ.create({ data: { tenantId, question: data.question, answer: data.answer, intent: data.intent || '' } });
  }

  async update(tenantId: string, id: string, data: { question?: string; answer?: string; intent?: string }) {
    const faq = await this.prisma.fAQ.findUnique({ where: { id } });
    if (!faq || faq.tenantId !== tenantId) throw new NotFoundException('FAQ no encontrada');
    return this.prisma.fAQ.update({ where: { id }, data });
  }
}
