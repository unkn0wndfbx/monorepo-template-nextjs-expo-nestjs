/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';

import { getGraphQLPath } from './config/api.config';
import { AppModule } from './modules/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    snapshot: true,
    logger: ['error', 'warn', 'log', 'verbose', 'debug'],
  });

  const configService = app.get(ConfigService);

  // Sécurité avec Helmet
  app.use(
    helmet({
      crossOriginEmbedderPolicy: false,
      contentSecurityPolicy: {
        directives: {
          imgSrc: [
            `'self'`,
            'data:',
            'apollo-server-landing-page.cdn.apollographql.com',
          ],
          scriptSrc: [`'self'`, `https: 'unsafe-inline'`],
          manifestSrc: [
            `'self'`,
            'apollo-server-landing-page.cdn.apollographql.com',
          ],
          frameSrc: [`'self'`, 'sandbox.embed.apollographql.com'],
        },
      },
    }),
  );

  app.use(cookieParser());

  const port = configService.get<number>('PORT') ?? 3001;
  const nodeEnv = configService.get<string>('NODE_ENV') ?? 'development';
  const isProduction = nodeEnv === 'production';

  const configuredOrigins =
    configService
      .get<string>('FRONTEND_URLS')
      ?.split(',')
      .map((url) => url.trim()) ?? [];
  const allowedOrigins = new Set([
    'http://localhost:3000',
    `http://localhost:${port}`,
    ...configuredOrigins.filter(Boolean),
  ]);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      if (!isProduction && /^https?:\/\/localhost(:\d+)?$/.test(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(port);

  app.enableShutdownHooks();

  const url = await app.getUrl();
  console.log(`🚀 Server is running on:`);
  console.log(`   ${url}`);
  console.log(`   http://localhost:${port}`);
  console.log(`\n📊 GraphQL Playground:`);
  console.log(`   ${url}${getGraphQLPath()}`);
  console.log(`   http://localhost:${port}${getGraphQLPath()}`);
}
bootstrap().catch((error) => {
  console.error('Error starting server:', error);
  process.exit(1);
});
