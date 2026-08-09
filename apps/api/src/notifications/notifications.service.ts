import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly waApiUrl: string;
  private readonly waApiKey: string;

  constructor(private configService: ConfigService) {
    this.waApiUrl = this.configService.get<string>('WA_API_URL', '');
    this.waApiKey = this.configService.get<string>('WA_API_KEY', '');
  }

  async sendPurchaseSuccess(phone: string, voucher: { code: string; package: string }) {
    const message = `*Pembelian Berhasil!*\n\n` +
      `Voucher: ${voucher.code}\n` +
      `Paket: ${voucher.package}\n` +
      `Username: ${voucher.code}\n` +
      `Password: ${voucher.code}\n\n` +
      `Terima kasih telah menggunakan Wifihave Serylogo.\n` +
      `Founder & Owner: Sery Logo`;

    return this.sendWhatsApp(phone, message);
  }

  async sendCommissionNotification(phone: string, amount: number, source: string) {
    const message = `*Komisi Masuk!*\n\n` +
      `Jumlah: Rp ${amount.toLocaleString()}\n` +
      `Sumber: ${source}\n\n` +
      `Saldo Anda telah diperbarui.`;

    return this.sendWhatsApp(phone, message);
  }

  async sendRouterOfflineNotification(phone: string, routerName: string) {
    const message = `*Peringatan: Router Offline*\n\n` +
      `Router: ${routerName}\n` +
      `Waktu: ${new Date().toLocaleString('id-ID')}\n\n` +
      `Silakan periksa koneksi router Anda.`;

    return this.sendWhatsApp(phone, message);
  }

  async sendWithdrawalStatus(phone: string, status: string, amount: number) {
    const message = `*Status Penarikan*\n\n` +
      `Status: ${status.toUpperCase()}\n` +
      `Jumlah: Rp ${amount.toLocaleString()}\n\n` +
      `Terima kasih.`;

    return this.sendWhatsApp(phone, message);
  }

  private async sendWhatsApp(phone: string, message: string) {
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
    } catch (error: any) {
      this.logger.error('Failed to send WhatsApp notification', error);
      return { success: false, error: error.message };
    }
  }
}
