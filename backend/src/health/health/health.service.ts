import { Injectable } from '@nestjs/common';
import { AppConfigService } from '../../config/app-config.service.js';

export interface HealthResponse {
    status: 'ok';
    service: string;
    environment: string;
}

@Injectable()
export class HealthService {
    constructor(
        private readonly configService: AppConfigService
    ) { }

    getHealth(): HealthResponse {
        const config = this.configService.getConfig();

        return {
            status: 'ok',
            service: config.serviceName,
            environment: config.nodeEnv,
        }
    }
}
