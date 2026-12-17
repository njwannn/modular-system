import { Injectable } from '@nestjs/common';
import { LightStatus } from '../domain/light-status.entity';

@Injectable()
export class LightControlService {
  private lightStatus = new LightStatus(false, 0);
  private lastUpdated = new Date();

  // BFF: Status ringkas khusus untuk Mobile
  getMobileStatus() {
    return {
      status: this.lightStatus.isOn ? 'ON' : 'OFF',
    };
  }

  // BFF: Status detail beserta intensitas cahaya untuk Web Dashboard
  getWebStatus() {
    return {
      isOn: this.lightStatus.isOn,
      status: this.lightStatus.isOn ? 'ON' : 'OFF',
      brightness: this.lightStatus.brightness,
      deviceName: 'Smart Living Room Lamp',
      lastUpdated: this.lastUpdated.toISOString(),
    };
  }

  // Mutasi state lampu (dipanggil oleh Web/Mobile via POST /light-control/toggle)
  toggleLight() {
    this.lightStatus.toggle();
    this.lastUpdated = new Date();
    return this.getWebStatus();
  }
}
