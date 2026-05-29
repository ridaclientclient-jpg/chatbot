import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FaqsService } from './faqs.service';

@Controller('faqs')
export class FaqsController {
  constructor(private readonly faqsService: FaqsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req) {
    return this.faqsService.list(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Request() req, @Body() body: { question: string; answer: string; intent?: string }) {
    return this.faqsService.create(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Request() req, @Param('id') id: string, @Body() body: { question?: string; answer?: string; intent?: string }) {
    return this.faqsService.update(req.user.tenantId, id, body);
  }
}
