import { Controller, Get, UseGuards, Header } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { User, UserRole } from '../users/user.entity';

@Controller('security')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SecurityController {
  @Get('headers')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Header('Content-Type', 'application/json')
  getSecurityHeaders() {
    return {
      security: {
        xssProtection: 'X-XSS-Protection: 1; mode=block',
        contentTypeSniffing: 'X-Content-Type-Options: nosniff',
        clickjacking: 'X-Frame-Options: DENY',
        hsts: 'Strict-Transport-Security: max-age=31536000; includeSubDomains',
        csp: 'Content-Security-Policy: default-src self',
        referrerPolicy: 'Referrer-Policy: strict-origin-when-cross-origin',
        permissionsPolicy: 'Permissions-Policy: camera=(), microphone=()',
      },
      status: 'enabled',
    };
  }

  @Get('status')
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  getSecurityStatus() {
    return {
      rateLimiting: 'enabled',
      inputSanitization: 'enabled',
      cors: 'restricted',
      sqlInjection: 'protected (TypeORM parameterized)',
      xssProtection: 'enabled',
      csrfProtection: 'enabled (Bearer token)',
      passwordHashing: 'bcrypt (cost 10)',
      credentialEncryption: 'AES-256-CBC',
      auditLogging: 'enabled',
      requestTimeout: '30s',
      maxBodySize: '1MB',
    };
  }
}
