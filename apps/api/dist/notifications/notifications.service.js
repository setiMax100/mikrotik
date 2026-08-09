"use strict";
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const tslib_1 = require("tslib");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(NotificationsService_1.name);
        this.waApiUrl = this.configService.get('WA_API_URL', '');
        this.waApiKey = this.configService.get('WA_API_KEY', '');
    }
    async sendPurchaseSuccess(phone, voucher) {
        const message = `*Pembelian Berhasil!*\n\n` +
            `Voucher: ${voucher.code}\n` +
            `Paket: ${voucher.package}\n` +
            `Username: ${voucher.code}\n` +
            `Password: ${voucher.code}\n\n` +
            `Terima kasih telah menggunakan Wifihave Serylogo.\n` +
            `Founder & Owner: Sery Logo`;
        return this.sendWhatsApp(phone, message);
    }
    async sendCommissionNotification(phone, amount, source) {
        const message = `*Komisi Masuk!*\n\n` +
            `Jumlah: Rp ${amount.toLocaleString()}\n` +
            `Sumber: ${source}\n\n` +
            `Saldo Anda telah diperbarui.`;
        return this.sendWhatsApp(phone, message);
    }
    async sendRouterOfflineNotification(phone, routerName) {
        const message = `*Peringatan: Router Offline*\n\n` +
            `Router: ${routerName}\n` +
            `Waktu: ${new Date().toLocaleString('id-ID')}\n\n` +
            `Silakan periksa koneksi router Anda.`;
        return this.sendWhatsApp(phone, message);
    }
    async sendWithdrawalStatus(phone, status, amount) {
        const message = `*Status Penarikan*\n\n` +
            `Status: ${status.toUpperCase()}\n` +
            `Jumlah: Rp ${amount.toLocaleString()}\n\n` +
            `Terima kasih.`;
        return this.sendWhatsApp(phone, message);
    }
    async sendWhatsApp(phone, message) {
        if (!this.waApiUrl || !this.waApiKey) {
            this.logger.warn('WhatsApp API not configured. Message: ' + message);
            return { success: false, message: 'WhatsApp API not configured' };
        }
        try {
            // ponytail: mock WA API call; replace with actual Fonnte/WhatsApp Business API when deployed
            this.logger.log(`Sending WA to ${phone}: ${message}`);
            // const response = await fetch(this.waApiUrl, {
            //   method: 'POST',
            //   headers: { 'Authorization': `Bearer ${this.waApiKey}` },
            //   body: JSON.stringify({ target: phone, message }),
            // });
            return { success: true, message: 'Notification sent' };
        }
        catch (error) {
            this.logger.error('Failed to send WhatsApp notification', error);
            return { success: false, error: error.message };
        }
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [config_1.ConfigService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map