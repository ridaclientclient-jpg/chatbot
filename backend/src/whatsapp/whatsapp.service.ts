import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WhatsappService {
  constructor(private prisma: PrismaService) {}

  async saveConfig(tenantId: string, data: { phoneNumber: string; apiToken: string; phoneId: string }) {
    return this.prisma.whatsAppConfig.upsert({
      where: { tenantId },
      create: { tenantId, phoneNumber: data.phoneNumber, apiToken: data.apiToken, phoneId: data.phoneId, connected: true },
      update: { phoneNumber: data.phoneNumber, apiToken: data.apiToken, phoneId: data.phoneId, connected: true },
    });
  }

  async sendMessage(tenantId: string, to: string, message: string) {
    const config = await this.prisma.whatsAppConfig.findUnique({ where: { tenantId } });
    if (!config || !config.connected || !config.apiToken || !config.phoneId) {
      throw new NotFoundException('WhatsApp no está configurado para esta empresa');
    }

    const url = `https://graph.facebook.com/v16.0/${config.phoneId}/messages`;
    try {
      const response = await axios.post(
        url,
        { messaging_product: 'whatsapp', to, type: 'text', text: { body: message } },
        {
          headers: {
            Authorization: `Bearer ${config.apiToken}`,
            'Content-Type': 'application/json',
          },
        },
      );
      return response.data;
    } catch (error) {
      console.error('WhatsApp Cloud API error', error?.response?.data || error.message);
      throw new InternalServerErrorException('Error enviando mensaje a WhatsApp');
    }
  }

  async receiveWebhook(payload: any) {
    const incoming = payload?.entry?.[0]?.changes?.[0]?.value;
    if (!incoming) {
      return { status: 'ignored' };
    }
    return { status: 'received', payload: incoming };
  }
}
