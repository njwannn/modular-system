// src/sensor/infrastructure/sensor.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SensorService } from '../application/sensor.service';

@Controller('sensor')
@UseGuards(AuthGuard('jwt'))
export class SensorController {
  constructor(private readonly sensorService: SensorService) {}

  // Endpoint khusus untuk Mobile (Terproteksi)
  @Get('mobile/dashboard')
  getMobileView() {
    return this.sensorService.getSummaryForMobile();
  }

  // Endpoint khusus untuk Web (Terproteksi)
  @Get('web/analytics')
  getWebView() {
    return this.sensorService.getFullDetailsForWeb();
  }
}