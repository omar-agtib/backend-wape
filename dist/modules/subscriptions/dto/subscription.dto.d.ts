import { SubscriptionPlan, SubscriptionStatus } from '../../../entities/subscription.entity';
export declare class CreateSubscriptionDto {
    subscriptionId: string;
    planType: SubscriptionPlan;
    status?: SubscriptionStatus;
    startDate: Date;
    endDate?: Date;
    price: number;
    currency?: string;
    paymentMethodId?: string;
    autoRenew?: boolean;
    maxUsers?: number;
    maxProjects?: number;
    maxStorage?: number;
}
export declare class UpdateSubscriptionDto {
    status?: SubscriptionStatus;
    endDate?: Date;
    renewalDate?: Date;
    price?: number;
    paymentMethodId?: string;
    autoRenew?: boolean;
    maxUsers?: number;
    maxProjects?: number;
    maxStorage?: number;
}
