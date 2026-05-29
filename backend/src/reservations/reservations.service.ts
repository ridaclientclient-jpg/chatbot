import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReservationsService {
  constructor(private prisma: PrismaService) {}

  async list(tenantId: string) {
    return this.prisma.reservation.findMany({ where: { tenantId }, orderBy: { scheduledAt: 'asc' } });
  }

  async create(tenantId: string, data: { customerName: string; phone: string; email?: string; service: string; scheduledAt: string }) {
    return this.prisma.reservation.create({
      data: {
        tenantId,
        customerName: data.customerName,
        phone: data.phone,
        email: data.email || '',
        service: data.service,
        scheduledAt: new Date(data.scheduledAt),
      },
    });
  }

  async update(tenantId: string, id: string, data: { status?: string; scheduledAt?: string }) {
    const reservation = await this.prisma.reservation.findUnique({ where: { id } });
    if (!reservation || reservation.tenantId !== tenantId) {
      throw new NotFoundException('Reserva no encontrada');
    }
    return this.prisma.reservation.update({
      where: { id },
      data: {
        status: data.status || reservation.status,
        scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : reservation.scheduledAt,
      },
    });
  }
}
