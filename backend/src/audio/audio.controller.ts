import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @UseGuards(JwtAuthGuard)
  @Get('assets')
  async assets(@Request() req) {
    return this.audioService.listAssets(req.user.tenantId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('assets')
  async add(@Request() req, @Body() body: { name: string; url: string; duration?: number }) {
    return this.audioService.addAsset(req.user.tenantId, body);
  }
}
