import { Injectable } from '@nestjs/common';
import { HealthCheckService, HealthCheckResult } from '@nestjs/terminus';

@Injectable()
export class AppService {
  constructor(private readonly health: HealthCheckService) {}

  async checkHealth(): Promise<HealthCheckResult> {
    return this.health.check([]);
  }
}
