import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CrmService {
  constructor(private prisma: PrismaService) {}

  async findContacts(tenantId: string) {
    return this.prisma.contact.findMany({ where: { tenantId }, orderBy: { updatedAt: 'desc' } });
  }

  async createContact(tenantId: string, data: { name: string; phone: string; email?: string; tags?: string[]; notes?: string }) {
    return this.prisma.contact.create({ data: { tenantId, name: data.name, phone: data.phone, email: data.email, tags: data.tags || [], notes: data.notes || '' } });
  }

  async createTicket(tenantId: string, data: { subject: string; description?: string; priority?: string; assigneeId?: string }) {
    return this.prisma.ticket.create({ data: { tenantId, subject: data.subject, description: data.description || '', priority: data.priority || 'medium', assigneeId: data.assigneeId } });
  }

  async listTickets(tenantId: string) {
    return this.prisma.ticket.findMany({ where: { tenantId }, orderBy: { updatedAt: 'desc' } });
  }

  async getContact(tenantId: string, id: string) {
    const contact = await this.prisma.contact.findUnique({ where: { id } });
    if (!contact || contact.tenantId !== tenantId) {
      throw new NotFoundException('Contact not found');
    }
    return contact;
  }
}
