"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VouchersModule = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const voucher_entity_1 = require("./voucher.entity");
const vouchers_service_1 = require("./vouchers.service");
const vouchers_controller_1 = require("./vouchers.controller");
let VouchersModule = class VouchersModule {
};
exports.VouchersModule = VouchersModule;
exports.VouchersModule = VouchersModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([voucher_entity_1.Voucher])],
        controllers: [vouchers_controller_1.VouchersController],
        providers: [vouchers_service_1.VouchersService],
        exports: [vouchers_service_1.VouchersService],
    })
], VouchersModule);
//# sourceMappingURL=vouchers.module.js.map