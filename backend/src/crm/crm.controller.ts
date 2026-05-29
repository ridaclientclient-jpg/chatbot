import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CrmService } from './crm.service';

@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @UseGuards(JwtAuthGuard)
  @Get('contacts')
  async contacts(@Request() req) {
    return this.crmService.findContacts(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('contacts')
  async createContact(@Request() req, @Body() body: { name: string; phone: string; email?: string; tags?: string[]; notes?: string }) {
    return this.crmService.createContact(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('tickets')
  async tickets(@Request() req) {
    return this.crmService.listTickets(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('tickets')
  async createTicket(@Request() req, @Body() body: { subject: string; description?: string; priority?: string; assigneeId?: string }) {
    return this.crmService.createTicket(req.user.tenantId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('contacts/:id')
  async contact(@Request() req, @Param('id') id: string) {
    return this.crmService.getContact(req.user.tenantId, id);
  }
}
