import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as CryptoJS from 'crypto-js';

@Injectable()
export class CryptoService {
  constructor(private configService: ConfigService) {}

  private get key(): string {
    return this.configService.get<string>('APP_KEY', 'default-key-change-this');
  }

  encrypt(plainText: string): string {
    return CryptoJS.AES.encrypt(plainText, this.key).toString();
  }

  decrypt(cipherText: string): string {
    const bytes = CryptoJS.AES.decrypt(cipherText, this.key);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
}
