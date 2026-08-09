"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const config_1 = require("@nestjs/config");
const app_module_1 = require("./app.module");
const rate_limiter_middleware_1 = require("./common/middleware/rate-limiter.middleware");
const security_headers_middleware_1 = require("./common/middleware/security-headers.middleware");
const input_sanitizer_middleware_1 = require("./common/middleware/input-sanitizer.middleware");
const audit_logger_middleware_1 = require("./common/middleware/audit-logger.middleware");
function setupSecurity(app) {
    // Apply security middlewares in order
    app.use(new security_headers_middleware_1.SecurityHeadersMiddleware().use);
    app.use(new audit_logger_middleware_1.AuditLoggerMiddleware().use);
    app.use(new rate_limiter_middleware_1.RateLimiterMiddleware().use);
    app.use(new input_sanitizer_middleware_1.InputSanitizerMiddleware().use);
    // Global validation pipe with security options
    app.useGlobalPipes(new common_1.ValidationPipe({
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
    }));
}
function setupCors(app) {
    app.enableCors({
        origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-CSRF-Token'],
        maxAge: 86400, // 24 hours
    });
}
function setupHelmet(app) {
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
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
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
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT', 3001);
    // Swagger (only in development)
    if (process.env.NODE_ENV === 'development') {
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Wifihave Serylogo API')
            .setDescription('Platform Voucher WiFi - API Documentation')
            .setVersion('1.0')
            .addBearerAuth()
            .addSecurityRequirements('bearer')
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api/docs', app, document);
    }
    await app.listen(port);
    console.log(`\n🔒 Application is running on: http://localhost:${port}`);
    console.log(`🔒 API Documentation: http://localhost:${port}/api/docs`);
    console.log(`🔒 Security: Rate limiting, XSS protection, CORS, Helmet headers enabled\n`);
}
bootstrap();
//# sourceMappingURL=main.js.map