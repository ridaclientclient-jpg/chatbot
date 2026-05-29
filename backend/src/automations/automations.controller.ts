import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AutomationsService } from './automations.service';

@Controller('automations')
export class AutomationsController {
  constructor(private readonly automationsService: AutomationsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req) {
    return this.automationsService.listRules(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Request() req, @Body() body: { name: string; triggerType: string; actionType: string; payload: any }) {
    return this.automationsService.createRule(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Request() req, @Param('id') id: string, @Body() body: { name?: string; actionType?: string; payload?: any; active?: boolean }) {
    return this.automationsService.updateRule(req.user.tenantId, id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Post('evaluate')
  async evaluate(@Request() req, @Body() body: { type: string; payload: any }) {
    return this.automationsService.evaluateEvent(req.user.tenantId, body);
  }
}
