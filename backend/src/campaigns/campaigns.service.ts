import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CampaignsService {
  constructor(private prisma: PrismaService) {}

  async list(tenantId: string) {
    return this.prisma.campaign.findMany({ where: { tenantId }, orderBy: { updatedAt: 'desc' } });
  }

  async create(tenantId: string, data: { name: string; description?: string; channels?: string[]; scheduledAt?: string }) {
    return this.prisma.campaign.create({ data: { tenantId, name: data.name, description: data.description || '', channels: data.channels || [], scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : undefined } });
  }

  async update(tenantId: string, id: string, data: any) {
    const c = await this.prisma.campaign.findUnique({ where: { id } });
    if (!c || c.tenantId !== tenantId) throw new NotFoundException('Campaign not found');
    return this.prisma.campaign.update({ where: { id }, data });
  }
}
