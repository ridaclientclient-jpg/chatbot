import { Controller, Get, Param } from '@nestjs/common';

@Controller('public')
export class PublicApiController {
  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Get('tenant/:domain')
  getTenantInfo(@Param('domain') domain: string) {
    // Public minimal info for integration (non-sensitive)
    return { domain, available: true };
  }
}
