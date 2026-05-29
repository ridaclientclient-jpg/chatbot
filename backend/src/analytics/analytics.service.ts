import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getOverview(tenantId: string) {
    const [conversationCount, contactCount, ticketCount, messageCount] = await Promise.all([
      this.prisma.conversation.count({ where: { tenantId } }),
      this.prisma.contact.count({ where: { tenantId } }),
      this.prisma.ticket.count({ where: { tenantId } }),
      this.prisma.message.count({ where: { conversation: { tenantId } } }),
    ]);

    const mostActiveContacts = await this.prisma.contact.findMany({
      where: { tenantId },
      orderBy: { updatedAt: 'desc' },
      take: 5,
    });

    return {
      summary: {
        conversations: conversationCount,
        contacts: contactCount,
        tickets: ticketCount,
        messages: messageCount,
      },
      activity: {
        mostActiveContacts,
      },
    };
  }
}
