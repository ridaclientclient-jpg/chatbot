import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('tenant')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @UseGuards(JwtAuthGuard)
  @Get('dashboard')
  async dashboard(@Request() req) {
    return this.tenantsService.getDashboard(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('branding')
  async updateBranding(@Request() req, @Body() body: { logoUrl?: string; primaryColor?: string; accentColor?: string; welcomeText?: string }) {
    return this.tenantsService.updateBranding(req.user.tenantId, body);
  }
}
