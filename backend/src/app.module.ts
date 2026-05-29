import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { TenantsModule } from './tenants/tenants.module';
import { ConversationsModule } from './conversations/conversations.module';
import { WhatsappModule } from './whatsapp/whatsapp.module';
import { OpenaiModule } from './openai/openai.module';
import { CrmModule } from './crm/crm.module';
import { BillingModule } from './billing/billing.module';
import { FaqsModule } from './faqs/faqs.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { AutomationsModule } from './automations/automations.module';
import { PaymentsModule } from './payments/payments.module';
import { ReservationsModule } from './reservations/reservations.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import { CampaignsModule } from './campaigns/campaigns.module';
import { PublicApiModule } from './publicapi/publicapi.module';
import { AudioModule } from './audio/audio.module';
import { WhitelabelModule } from './whitelabel/whitelabel.module';
import { ChatGateway } from './realtime/chat.gateway';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    AuthModule,
    TenantsModule,
    ConversationsModule,
    WhatsappModule,
    OpenaiModule,
    CrmModule,
    BillingModule,
    FaqsModule,
    AnalyticsModule,
    AutomationsModule,
    PaymentsModule,
    ReservationsModule,
    KnowledgeModule,
    CampaignsModule,
    PublicApiModule,
    AudioModule,
    WhitelabelModule,
  ],
  providers: [PrismaService, ChatGateway],
})
export class AppModule {}
