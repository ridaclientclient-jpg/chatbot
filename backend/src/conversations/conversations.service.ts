import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OpenaiService } from '../openai/openai.service';

@Injectable()
export class ConversationsService {
  constructor(private prisma: PrismaService, private openaiService: OpenaiService) {}

  async findAll(tenantId: string) {
    return this.prisma.conversation.findMany({
      where: { tenantId },
      include: { messages: { orderBy: { createdAt: 'asc' } }, contact: true },
      orderBy: { updatedAt: 'desc' },
      take: 50,
    });
  }

  async createMessage(tenantId: string, data: { conversationId: string; sender: string; type: string; content: string }) {
    const conversation = await this.prisma.conversation.findUnique({ where: { id: data.conversationId } });
    if (!conversation || conversation.tenantId !== tenantId) {
      throw new NotFoundException('Conversation not found');
    }

    const message = await this.prisma.message.create({
      data: {
        conversationId: data.conversationId,
        sender: data.sender,
        type: data.type as any,
        content: data.content,
      },
    });

    return message;
  }

  async sendToAI(tenantId: string, conversationId: string, prompt: string, tone: string) {
    const conversation = await this.prisma.conversation.findUnique({
      where: { id: conversationId },
      include: { messages: { orderBy: { createdAt: 'asc' } }, contact: true },
    });
    if (!conversation || conversation.tenantId !== tenantId) {
      throw new NotFoundException('Conversation not found');
    }

    const context = conversation.messages.map((message) => `${message.sender}: ${message.content}`).join('\n');
    const response = await this.openaiService.createChatCompletion({
      tenantId,
      messages: [
        { role: 'system', content: `Eres un asistente de ventas y soporte moderno, con tono ${tone}. Responde de forma humana y breve.` },
        { role: 'user', content: `${context}\nUsuario: ${prompt}` },
      ],
    });

    const aiMessage = await this.prisma.message.create({
      data: {
        conversationId: conversation.id,
        sender: 'assistant',
        type: 'TEXT',
        content: response,
      },
    });

    return aiMessage;
  }

  async startConversation(tenantId: string, contactId: string, title: string) {
    return this.prisma.conversation.create({
      data: {
        tenantId,
        title,
        contactId,
      },
    });
  }
}
