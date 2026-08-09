"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CryptoService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const CryptoJS = tslib_1.__importStar(require("crypto-js"));
let CryptoService = class CryptoService {
    constructor(configService) {
        this.configService = configService;
    }
    get key() {
        return this.configService.get('APP_KEY', 'default-key-change-this');
    }
    encrypt(plainText) {
        return CryptoJS.AES.encrypt(plainText, this.key).toString();
    }
    decrypt(cipherText) {
        const bytes = CryptoJS.AES.decrypt(cipherText, this.key);
        return bytes.toString(CryptoJS.enc.Utf8);
    }
};
exports.CryptoService = CryptoService;
exports.CryptoService = CryptoService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [config_1.ConfigService])
], CryptoService);
//# sourceMappingURL=crypto.service.js.map