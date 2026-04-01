export declare enum SubscriptionPlan {
    FREE = "free",
    BASIC = "basic",
    PROFESSIONAL = "professional",
    ENTERPRISE = "enterprise"
}
export declare enum SubscriptionStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    SUSPENDED = "suspended",
    CANCELLED = "cancelled"
}
export declare class Subscription {
    id: string;
    organizationId: string;
    plan: SubscriptionPlan;
    status: SubscriptionStatus;
    startDate: Date;
    endDate: Date;
    renewalDate: Date;
    amount: number;
    currency: string;
    maxProjects: number;
    maxUsers: number;
    maxStorage: number;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
