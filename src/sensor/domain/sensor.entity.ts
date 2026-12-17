export class SensorData {
  constructor(
    public readonly id: string,
    public value: number,
    public unit: string,
    public deviceName: string,
    public batteryLevel: number,
    public timestamp: Date,
  ) {}

  // Memeriksa apakah suhu normal (15°C - 35°C)
  isNormal(): boolean {
    return this.value >= 15 && this.value <= 35;
  }

  // Memeriksa apakah baterai kritis
  isBatteryCritical(): boolean {
    return this.batteryLevel < 20;
  }
}
