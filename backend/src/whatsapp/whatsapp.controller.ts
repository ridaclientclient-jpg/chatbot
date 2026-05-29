import { Body, Controller, Get, Post, Query, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WhatsappService } from './whatsapp.service';

@Controller('whatsapp')
export class WhatsappController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @UseGuards(JwtAuthGuard)
  @Post('connect')
  async connect(@Request() req, @Body() body: { phoneNumber: string; apiToken: string; phoneId: string }) {
    return this.whatsappService.saveConfig(req.user.tenantId, body);
  }

  @Get('webhook')
  verifyWebhook(@Query('hub.mode') mode: string, @Query('hub.verify_token') token: string, @Query('hub.challenge') challenge: string) {
    const verifyToken = process.env.WHATSAPP_WEBHOOK_TOKEN || 'whatsapp_verify';
    if (mode === 'subscribe' && token === verifyToken) {
      return +challenge;
    }
    return 'Verification failed';
  }

  @Post('webhook')
  async webhook(@Body() body: any) {
    return this.whatsappService.receiveWebhook(body);
  }
}
