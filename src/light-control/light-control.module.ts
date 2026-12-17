import { Module } from '@nestjs/common';
import { LightControlController } from './infrastructure/light-control.controller';
import { LightControlService } from './application/light-control.service';

@Module({
  controllers: [LightControlController],
  providers: [LightControlService],
})
export class LightControlModule {}
