import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private config: ConfigService) {
    const secret = this.config.get<string>('STRIPE_SECRET_KEY');
    if (!secret) {
      throw new InternalServerErrorException('STRIPE_SECRET_KEY no configurado');
    }
    this.stripe = new Stripe(secret, { apiVersion: '2024-11-15' });
  }

  async createCheckoutSession(tenantId: string, plan: string, returnUrl: string) {
    const priceMap: Record<string, string | undefined> = {
      FREE: this.config.get<string>('STRIPE_PRICE_FREE'),
      STARTER: this.config.get<string>('STRIPE_PRICE_STARTER'),
      SCALE: this.config.get<string>('STRIPE_PRICE_SCALE'),
      ENTERPRISE: this.config.get<string>('STRIPE_PRICE_ENTERPRISE'),
    };
    const priceId = priceMap[plan];
    if (!priceId) {
      throw new InternalServerErrorException('Plan inválido');
    }
    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      metadata: { tenantId, plan },
      success_url: returnUrl,
      cancel_url: returnUrl,
    });
    return { url: session.url };
  }
}
