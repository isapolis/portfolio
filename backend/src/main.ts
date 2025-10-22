// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Habilita CORS para permitir peticiones desde tu red interna o frontend
  app.enableCors();

  // ✅ Agrega validaciones automáticas a todos los DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina campos que no están en el DTO
      forbidNonWhitelisted: true, // Lanza error si llegan campos extra
      transform: true, // Convierte los tipos automáticamente (string → number, etc.)
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ✅ Carga del puerto desde .env o usa 3000 por defecto
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;
  app.setGlobalPrefix('api'); // Prefijo global para todas las rutas

  await app.listen(port, '0.0.0.0');
  console.log(`🚀 Servidor NestJS corriendo en: http://localhost:${port}/api`);
}

bootstrap();
