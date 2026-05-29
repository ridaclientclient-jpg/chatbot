import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OpenaiService {
  private client: OpenAI;

  constructor(private config: ConfigService, private prisma: PrismaService) {
    this.client = new OpenAI({ apiKey: this.config.get<string>('OPENAI_API_KEY') });
  }

  async createChatCompletion(options: { tenantId: string; messages: Array<{ role: string; content: string }> }) {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: options.messages,
        temperature: 0.7,
      });
      return response.choices?.[0]?.message?.content ?? 'Lo siento, no pude generar una respuesta en este momento.';
    } catch (error) {
      console.error('OpenAI error:', error);
      throw new InternalServerErrorException('Error en el motor de IA');
    }
  }

  async scoreIntent(tenantId: string, text: string) {
    const prompt = `Detecta la intención principal del siguiente mensaje y devuélvela en una sola palabra: ${text}`;
    const response = await this.createChatCompletion({
      tenantId,
      messages: [{ role: 'user', content: prompt }],
    });
    return response;
  }
}
