import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WhitelabelService {
  constructor(private prisma: PrismaService) {}

  async get(tenantId: string) {
    return this.prisma.whiteLabel.findUnique({ where: { tenantId } as any });
  }

  async upsert(tenantId: string, data: any) {
    return this.prisma.whiteLabel.upsert({ where: { tenantId }, create: { tenantId, ...data }, update: data });
  }
}
