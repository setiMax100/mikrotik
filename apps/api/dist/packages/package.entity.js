"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Package = void 0;
const tslib_1 = require("tslib");
const typeorm_1 = require("typeorm");
const router_entity_1 = require("../routers/router.entity");
let Package = class Package {
};
exports.Package = Package;
tslib_1.__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    tslib_1.__metadata("design:type", String)
], Package.prototype, "id", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Package.prototype, "name", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 12, scale: 2 }),
    tslib_1.__metadata("design:type", Number)
], Package.prototype, "price", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ default: 60 }),
    tslib_1.__metadata("design:type", Number)
], Package.prototype, "durationMinutes", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)({ default: '5M/5M' }),
    tslib_1.__metadata("design:type", String)
], Package.prototype, "bandwidthLimit", void 0);
tslib_1.__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], Package.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    tslib_1.__metadata("design:type", Date)
], Package.prototype, "updatedAt", void 0);
tslib_1.__decorate([
    (0, typeorm_1.ManyToOne)(() => router_entity_1.Router, { onDelete: 'CASCADE' }),
    tslib_1.__metadata("design:type", router_entity_1.Router)
], Package.prototype, "router", void 0);
tslib_1.__decorate([
    (0, typeorm_1.Column)(),
    tslib_1.__metadata("design:type", String)
], Package.prototype, "routerId", void 0);
exports.Package = Package = tslib_1.__decorate([
    (0, typeorm_1.Entity)('packages')
], Package);
//# sourceMappingURL=package.entity.js.map