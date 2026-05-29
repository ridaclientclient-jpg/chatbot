import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { KnowledgeService } from './knowledge.service';

@Controller('knowledge')
export class KnowledgeController {
  constructor(private readonly knowledgeService: KnowledgeService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req) {
    return this.knowledgeService.list(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Request() req, @Body() body: { title: string; source: string; content: string; metadata?: any }) {
    return this.knowledgeService.create(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Post('answer')
  async answer(@Request() req, @Body() body: { question: string }) {
    return this.knowledgeService.answer(req.user.tenantId, body.question);
  }
}
