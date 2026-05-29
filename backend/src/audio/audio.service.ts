import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AudioService {
  constructor(private prisma: PrismaService) {}

  async listAssets(tenantId: string) {
    return this.prisma.audioAsset.findMany({ where: { tenantId } });
  }

  async addAsset(tenantId: string, data: { name: string; url: string; duration?: number }) {
    return this.prisma.audioAsset.create({ data: { tenantId, name: data.name, url: data.url, duration: data.duration } });
  }
}
