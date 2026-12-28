import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  const PORT = process.env.PORT ?? 4000;

  await app.listen(PORT, () => (console.log(`Application stated at http://localhost:${PORT}/api/v1/health`)));
}

await bootstrap();
