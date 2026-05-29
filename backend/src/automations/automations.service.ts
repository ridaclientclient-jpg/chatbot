import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AutomationsService {
  constructor(private prisma: PrismaService) {}

  async listRules(tenantId: string) {
    return this.prisma.automationRule.findMany({ where: { tenantId, active: true }, orderBy: { updatedAt: 'desc' } });
  }

  async createRule(tenantId: string, data: { name: string; triggerType: string; actionType: string; payload: any }) {
    return this.prisma.automationRule.create({
      data: {
        tenantId,
        name: data.name,
        triggerType: data.triggerType,
        actionType: data.actionType,
        payload: data.payload,
        active: true,
      },
    });
  }

  async updateRule(tenantId: string, id: string, data: { name?: string; actionType?: string; payload?: any; active?: boolean }) {
    const rule = await this.prisma.automationRule.findUnique({ where: { id } });
    if (!rule || rule.tenantId !== tenantId) {
      throw new NotFoundException('Regla de automatización no encontrada');
    }
    return this.prisma.automationRule.update({ where: { id }, data });
  }

  async evaluateEvent(tenantId: string, event: { type: string; payload: any }) {
    const rules = await this.prisma.automationRule.findMany({ where: { tenantId, active: true } });
    const matched = rules.filter((rule) => rule.triggerType === event.type);
    return matched.map((rule) => ({ ruleId: rule.id, actionType: rule.actionType, payload: rule.payload }));
  }
}
