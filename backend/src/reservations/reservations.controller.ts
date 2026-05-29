import { Body, Controller, Get, Patch, Param, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ReservationsService } from './reservations.service';

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Request() req) {
    return this.reservationsService.list(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Request() req,
    @Body() body: { customerName: string; phone: string; email?: string; service: string; scheduledAt: string },
  ) {
    return this.reservationsService.create(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Request() req, @Param('id') id: string, @Body() body: { status?: string; scheduledAt?: string }) {
    return this.reservationsService.update(req.user.tenantId, id, body);
  }
}
