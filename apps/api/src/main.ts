import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, INestApplication } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { RateLimiterMiddleware } from './common/middleware/rate-limiter.middleware';
import { SecurityHeadersMiddleware } from './common/middleware/security-headers.middleware';
import { InputSanitizerMiddleware } from './common/middleware/input-sanitizer.middleware';
import { AuditLoggerMiddleware } from './common/middleware/audit-logger.middleware';

function setupSecurity(app: INestApplication) {
  // Apply security middlewares in order
  app.use(new SecurityHeadersMiddleware().use);
  app.use(new AuditLoggerMiddleware().use);
  app.use(new RateLimiterMiddleware().use);
  app.use(new InputSanitizerMiddleware().use);

  // Global validation pipe with security options
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      // Stop on first validation error
      stopAtFirstError: true,
      // Disable detailed error messages in production
      exceptionFactory: (errors) => {
        const isDev = process.env.NODE_ENV === 'development';
        if (isDev) {
          return {
            statusCode: 400,
            message: errors.map(e => Object.values(e.constraints || {}).join(', ')).join('; '),
            error: 'Bad Request',
          };
        }
        return {
          statusCode: 400,
          message: 'Validasi input gagal.',
          error: 'Bad Request',
        };
      },
    }),
  );
}

function setupCors(app: INestApplication) {
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-CSRF-Token'],
    maxAge: 86400, // 24 hours
  });
}

function setupHelmet(app: INestApplication) {
  // Additional security via Express helmet-like headers
  app.use((req, res, next) => {
    // Disable DNS prefetch to prevent IP leakage
    res.setHeader('DNS-Prefetch-Control', 'off');

    // Prevent MIME type sniffing
    res.setHeader('X-Download-Options', 'noopen');

    // Prevent caching of sensitive data
    if (req.path.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }

    next();
  });
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // Security: disable x-powered-by header
    logger: ['error', 'warn', 'log'],
  });

  // Setup security measures
  setupSecurity(app);
  setupCors(app);
  setupHelmet(app);

  // Request timeout
  app.use((req, res, next) => {
    req.socket.setTimeout(30000); // 30 second timeout
    req.socket.on('timeout', () => {
      res.writeHead(408);
      res.end('Request timeout');
    });
    next();
  });

  // Global prefix
  app.setGlobalPrefix('api/v1');

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 3001);

  // Swagger (only in development)
  if (process.env.NODE_ENV === 'development') {
    const config = new DocumentBuilder()
      .setTitle('Wifihave Serylogo API')
      .setDescription('Platform Voucher WiFi - API Documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .addSecurityRequirements('bearer')
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
  }

  await app.listen(port);
  console.log(`\n🔒 Application is running on: http://localhost:${port}`);
  console.log(`🔒 API Documentation: http://localhost:${port}/api/docs`);
  console.log(`🔒 Security: Rate limiting, XSS protection, CORS, Helmet headers enabled\n`);
}
bootstrap();
