"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoutersModule = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const router_entity_1 = require("./router.entity");
const routers_service_1 = require("./routers.service");
const routers_controller_1 = require("./routers.controller");
const crypto_service_1 = require("../common/crypto.service");
let RoutersModule = class RoutersModule {
};
exports.RoutersModule = RoutersModule;
exports.RoutersModule = RoutersModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([router_entity_1.Router])],
        controllers: [routers_controller_1.RoutersController],
        providers: [routers_service_1.RoutersService, crypto_service_1.CryptoService],
        exports: [routers_service_1.RoutersService],
    })
], RoutersModule);
//# sourceMappingURL=routers.module.js.map