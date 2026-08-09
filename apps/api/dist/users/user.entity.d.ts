export declare enum UserRole {
    SUPERADMIN = "superadmin",
    ADMIN = "admin",
    VENDOR = "vendor",
    OWNER = "owner"
}
export declare class User {
    id: string;
    name: string;
    email: string;
    password: string;
    phone?: string;
    role: UserRole;
    referralCode?: string;
    upline?: User;
    uplineId?: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
