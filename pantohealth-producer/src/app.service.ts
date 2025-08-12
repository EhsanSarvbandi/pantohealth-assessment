// pantohealth-producer/src/app.service.ts

import { Injectable, Logger } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { Interval } from '@nestjs/schedule';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);
  constructor(private readonly amqpConnection: AmqpConnection) {}

  @Interval(10000)
  async sendSampleData() {
    const deviceId = 'iot-device-' + Math.floor(Math.random() * 100);
    const speed = Math.random() * 5;
    const timestamp = Date.now();

    const payload = {
      [deviceId]: {
        data: [[timestamp, [51.5, 12.5, speed]]],
        time: timestamp,
      },
    };

    try {
      await this.amqpConnection.publish(
        'pantohealth-exchange',
        'x-ray.data',
        payload,
      );
      this.logger.log(`Successfully published message for device: ${deviceId}`);
    } catch (e) {
      this.logger.error(`Failed to publish message for device ${deviceId}`, e);
    }
  }
}
