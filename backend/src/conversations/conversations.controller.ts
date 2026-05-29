import { Body, Controller, Get, Param, Post, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ConversationsService } from './conversations.service';

@Controller('conversations')
export class ConversationsController {
  constructor(private readonly conversationsService: ConversationsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req) {
    return this.conversationsService.findAll(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('message')
  async createMessage(@Request() req, @Body() body: { conversationId: string; content: string; type?: string }) {
    return this.conversationsService.createMessage(req.user.tenantId, {
      conversationId: body.conversationId,
      sender: req.user.email,
      type: body.type || 'TEXT',
      content: body.content,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/ai')
  async respondWithAI(@Request() req, @Param('id') id: string, @Body() body: { prompt: string; tone?: string }) {
    return this.conversationsService.sendToAI(req.user.tenantId, id, body.prompt, body.tone || 'amistoso');
  }

  @UseGuards(JwtAuthGuard)
  @Post('start')
  async start(@Request() req, @Body() body: { contactId: string; title: string }) {
    return this.conversationsService.startConversation(req.user.tenantId, body.contactId, body.title);
  }
}
