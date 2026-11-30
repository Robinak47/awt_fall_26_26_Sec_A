import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { Domain } from 'domain';
import { METHODS } from 'http';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors({
    Domain: 'http://localhost:5378',
    METHODS: ['POST', 'GET', 'PUT', 'PATCH', 'DELETE'],
    Credential: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
