import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,             // remover valores não listados no DTO
    forbidNonWhitelisted: true,  // a requisição é recusada quando há parâmetros não inclusos no DTO
    transform: true,             // transforma os dados no tipo do DTO
  }))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
