import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FlowsService {
  constructor(private prisma: PrismaService) {}

  async list(tenantId: string) {
    return this.prisma.flow.findMany({ where: { tenantId }, orderBy: { updatedAt: 'desc' } });
  }

  async create(tenantId: string, data: { name: string; type: string; nodes: any }) {
    return this.prisma.flow.create({ data: { tenantId, name: data.name, type: data.type, nodes: data.nodes } });
  }

  async update(tenantId: string, id: string, data: any) {
    const flow = await this.prisma.flow.findUnique({ where: { id } });
    if (!flow || flow.tenantId !== tenantId) throw new NotFoundException('Flow no encontrado');
    return this.prisma.flow.update({ where: { id }, data });
  }
}
