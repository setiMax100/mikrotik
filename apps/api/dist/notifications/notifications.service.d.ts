import { ConfigService } from '@nestjs/config';
export declare class NotificationsService {
    private configService;
    private readonly logger;
    private readonly waApiUrl;
    private readonly waApiKey;
    constructor(configService: ConfigService);
    sendPurchaseSuccess(phone: string, voucher: {
        code: string;
        package: string;
    }): Promise<{
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        message?: undefined;
    }>;
    sendCommissionNotification(phone: string, amount: number, source: string): Promise<{
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        message?: undefined;
    }>;
    sendRouterOfflineNotification(phone: string, routerName: string): Promise<{
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        message?: undefined;
    }>;
    sendWithdrawalStatus(phone: string, status: string, amount: number): Promise<{
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        message?: undefined;
    }>;
    private sendWhatsApp;
}
