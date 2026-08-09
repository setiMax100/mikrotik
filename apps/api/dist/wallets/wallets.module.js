"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletsModule = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const wallet_entity_1 = require("./wallet.entity");
const wallet_mutation_entity_1 = require("./wallet-mutation.entity");
const withdrawal_entity_1 = require("./withdrawal.entity");
const wallets_service_1 = require("./wallets.service");
const wallets_controller_1 = require("./wallets.controller");
let WalletsModule = class WalletsModule {
};
exports.WalletsModule = WalletsModule;
exports.WalletsModule = WalletsModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([wallet_entity_1.Wallet, wallet_mutation_entity_1.WalletMutation, withdrawal_entity_1.Withdrawal])],
        controllers: [wallets_controller_1.WalletsController],
        providers: [wallets_service_1.WalletsService],
        exports: [wallets_service_1.WalletsService],
    })
], WalletsModule);
//# sourceMappingURL=wallets.module.js.map