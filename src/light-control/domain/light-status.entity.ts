export class LightStatus {
  constructor(
    public isOn: boolean,
    public brightness: number,
  ) {}

  toggle(): void {
    this.isOn = !this.isOn;
    this.brightness = this.isOn ? (this.brightness > 0 ? this.brightness : 80) : 0;
  }
}
