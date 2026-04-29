import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { InterestsService } from './interests/interests.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const interestsService = app.get(InterestsService);
  await interestsService.createDefaultInterestsIfEmpty();

  await app.listen(3000);
}

bootstrap();