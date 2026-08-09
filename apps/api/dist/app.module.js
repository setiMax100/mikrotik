"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const jwt_1 = require("@nestjs/jwt");
// Modules
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const routers_module_1 = require("./routers/routers.module");
const packages_module_1 = require("./packages/packages.module");
const vouchers_module_1 = require("./vouchers/vouchers.module");
const transactions_module_1 = require("./transactions/transactions.module");
const wallets_module_1 = require("./wallets/wallets.module");
const notifications_module_1 = require("./notifications/notifications.module");
const mikrotik_module_1 = require("./mikrotik/mikrotik.module");
const admin_module_1 = require("./admin/admin.module");
const security_module_1 = require("./security/security.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: 'wifihave.db',
                autoLoadEntities: true,
                synchronize: true,
                logging: ['error', 'warn'],
            }),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'wifihave-serylogo-secret-key-change-in-production',
                signOptions: { expiresIn: '7d' },
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            routers_module_1.RoutersModule,
            packages_module_1.PackagesModule,
            vouchers_module_1.VouchersModule,
            transactions_module_1.TransactionsModule,
            wallets_module_1.WalletsModule,
            notifications_module_1.NotificationsModule,
            mikrotik_module_1.MikrotikModule,
            admin_module_1.AdminModule,
            security_module_1.SecurityModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map