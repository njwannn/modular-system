import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { LightControlService } from '../application/light-control.service';

@Controller('light-control')
@UseGuards(AuthGuard('jwt'))
export class LightControlController {
  constructor(private readonly lightControlService: LightControlService) {}

  // Endpoint BFF khusus untuk Mobile (Terproteksi JWT)
  @Get('mobile')
  getMobileStatus() {
    return this.lightControlService.getMobileStatus();
  }

  // Endpoint BFF khusus untuk Web (Terproteksi JWT)
  @Get('web')
  getWebStatus() {
    return this.lightControlService.getWebStatus();
  }

  // Endpoint untuk mengubah status lampu (Terproteksi JWT)
  @Post('toggle')
  toggleLight() {
    return this.lightControlService.toggleLight();
  }
}
