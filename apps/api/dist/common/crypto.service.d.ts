import { ConfigService } from '@nestjs/config';
export declare class CryptoService {
    private configService;
    constructor(configService: ConfigService);
    private get key();
    encrypt(plainText: string): string;
    decrypt(cipherText: string): string;
}
