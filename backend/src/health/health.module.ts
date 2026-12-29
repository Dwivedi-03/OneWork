import { Module } from '@nestjs/common';
import { HealthController } from './health/health.controller.js';
import { HealthService } from './health/health.service.js';
import { AppConfigModule } from '../config/app-config.module.js';

@Module({
  imports: [AppConfigModule],
  controllers: [HealthController],
  providers: [HealthService]
})
export class HealthModule { }
