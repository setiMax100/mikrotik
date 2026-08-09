"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackagesModule = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const package_entity_1 = require("./package.entity");
const packages_service_1 = require("./packages.service");
const packages_controller_1 = require("./packages.controller");
let PackagesModule = class PackagesModule {
};
exports.PackagesModule = PackagesModule;
exports.PackagesModule = PackagesModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([package_entity_1.Package])],
        controllers: [packages_controller_1.PackagesController],
        providers: [packages_service_1.PackagesService],
        exports: [packages_service_1.PackagesService],
    })
], PackagesModule);
//# sourceMappingURL=packages.module.js.map