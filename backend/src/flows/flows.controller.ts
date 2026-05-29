import { Body, Controller, Get, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FlowsService } from './flows.service';

@Controller('flows')
export class FlowsController {
  constructor(private readonly flowsService: FlowsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req) {
    return this.flowsService.list(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Request() req, @Body() body: { name: string; type: string; nodes: any }) {
    return this.flowsService.create(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Request() req, @Body() body: any) {
    return this.flowsService.update(req.user.tenantId, body.id, body);
  }
}
