export declare class SecurityController {
    getSecurityHeaders(): {
        security: {
            xssProtection: string;
            contentTypeSniffing: string;
            clickjacking: string;
            hsts: string;
            csp: string;
            referrerPolicy: string;
            permissionsPolicy: string;
        };
        status: string;
    };
    getSecurityStatus(): {
        rateLimiting: string;
        inputSanitization: string;
        cors: string;
        sqlInjection: string;
        xssProtection: string;
        csrfProtection: string;
        passwordHashing: string;
        credentialEncryption: string;
        auditLogging: string;
        requestTimeout: string;
        maxBodySize: string;
    };
}
