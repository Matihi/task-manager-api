
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { RequestTimeInterceptor } from './common/interceptors/request-time.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new RequestTimeInterceptor());

  await app.listen(process.env.PORT ?? 3000);

  console.log('Task Manager API is running!');
}

await bootstrap();
