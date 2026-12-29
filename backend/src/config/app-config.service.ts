
import { Injectable } from '@nestjs/common';

export interface AppConfig {
  port: number;
  serviceName: string;
  nodeEnv: string;
}

@Injectable()
export class AppConfigService {
  getConfig(): AppConfig {
    return {
      port: Number(process.env.PORT ?? 4000),
      serviceName: process.env.SERVICE_NAME ?? 'onework-api',
      nodeEnv: process.env.NODE_ENV ?? 'development',
    };
  }
}