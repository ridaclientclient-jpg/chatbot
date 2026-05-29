import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TenantsService {
  constructor(private prisma: PrismaService) {}

  async getDashboard(tenantId: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      include: {
        subscription: true,
        conversations: { take: 5, orderBy: { updatedAt: 'desc' } },
        contacts: { take: 5, orderBy: { updatedAt: 'desc' } },
      },
    });
    if (!tenant) throw new NotFoundException('Tenant not found');
    const openConversations = await this.prisma.conversation.count({ where: { tenantId, status: 'open' } });
    const contactCount = await this.prisma.contact.count({ where: { tenantId } });
    return {
      tenant: { id: tenant.id, name: tenant.name, domain: tenant.domain },
      stats: {
        openConversations,
        contactCount,
        customersAttended: tenant.conversations.length,
      },
      subscription: tenant.subscription,
      recentContacts: tenant.contacts,
      recentConversations: tenant.conversations,
    };
  }

  async updateBranding(tenantId: string, data: { logoUrl?: string; primaryColor?: string; accentColor?: string; welcomeText?: string }) {
    const branding = await this.prisma.branding.upsert({
      where: { tenantId },
      create: { tenantId, ...data },
      update: data,
    });
    return branding;
  }
}
