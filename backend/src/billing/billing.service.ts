import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BillingService {
  constructor(private prisma: PrismaService) {}

  async getSubscription(tenantId: string) {
    const subscription = await this.prisma.subscription.findUnique({ where: { tenantId } });
    if (!subscription) {
      throw new NotFoundException('Subscription not found');
    }
    return subscription;
  }

  async updatePlan(tenantId: string, plan: 'FREE' | 'STARTER' | 'SCALE' | 'ENTERPRISE') {
    return this.prisma.subscription.upsert({
      where: { tenantId },
      create: { tenantId, plan, monthlyLimit: plan === 'FREE' ? 500 : plan === 'STARTER' ? 3000 : 15000, status: 'active' },
      update: { plan, monthlyLimit: plan === 'FREE' ? 500 : plan === 'STARTER' ? 3000 : 15000 },
    });
  }
}
