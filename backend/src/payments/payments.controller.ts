import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('checkout')
  async checkout(@Request() req, @Body() body: { plan: string; returnUrl: string }) {
    return this.paymentsService.createCheckoutSession(req.user.tenantId, body.plan, body.returnUrl);
  }

  @Get('status')
  async status() {
    return { status: 'available', provider: 'stripe' };
  }
}
