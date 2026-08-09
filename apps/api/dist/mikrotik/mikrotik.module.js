"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MikrotikModule = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const router_entity_1 = require("../routers/router.entity");
const voucher_entity_1 = require("../vouchers/voucher.entity");
const transaction_entity_1 = require("../transactions/transaction.entity");
const mikrotik_service_1 = require("./mikrotik.service");
const mikrotik_controller_1 = require("./mikrotik.controller");
const wallets_module_1 = require("../wallets/wallets.module");
const notifications_module_1 = require("../notifications/notifications.module");
let MikrotikModule = class MikrotikModule {
};
exports.MikrotikModule = MikrotikModule;
exports.MikrotikModule = MikrotikModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([router_entity_1.Router, voucher_entity_1.Voucher, transaction_entity_1.Transaction]),
            wallets_module_1.WalletsModule,
            notifications_module_1.NotificationsModule,
        ],
        controllers: [mikrotik_controller_1.MikrotikController],
        providers: [mikrotik_service_1.MikrotikService],
        exports: [mikrotik_service_1.MikrotikService],
    })
], MikrotikModule);
//# sourceMappingURL=mikrotik.module.js.map