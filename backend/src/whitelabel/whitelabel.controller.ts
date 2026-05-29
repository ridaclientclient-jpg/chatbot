import { Body, Controller, Patch, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WhitelabelService } from './whitelabel.service';

@Controller('whitelabel')
export class WhitelabelController {
  constructor(private readonly whitelabelService: WhitelabelService) {}

  @UseGuards(JwtAuthGuard)
  @Patch()
  async update(@Request() req, @Body() body: any) {
    return this.whitelabelService.upsert(req.user.tenantId, body);
  }
}
