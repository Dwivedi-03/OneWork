import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { AppConfigService } from './config/app-config.service.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(AppConfigService);
  const config = configService.getConfig();

  app.setGlobalPrefix('api/v1');

  const PORT = config.port;

  await app.listen(PORT, () => (console.log(`Application stated at http://localhost:${PORT}/api/v1/health`)));
}

await bootstrap();
