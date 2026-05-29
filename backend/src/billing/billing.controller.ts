import { Body, Controller, Get, Patch, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BillingService } from './billing.service';

@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @UseGuards(JwtAuthGuard)
  @Get('subscription')
  async subscription(@Request() req) {
    return this.billingService.getSubscription(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('plan')
  async updatePlan(@Request() req, @Body() body: { plan: 'FREE' | 'STARTER' | 'SCALE' | 'ENTERPRISE' }) {
    return this.billingService.updatePlan(req.user.tenantId, body.plan);
  }
}
