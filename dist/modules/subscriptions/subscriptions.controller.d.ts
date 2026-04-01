import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto, UpdateSubscriptionDto } from './dto/subscription.dto';
import { SubscriptionPlan, SubscriptionStatus } from '../../entities/subscription.entity';
export declare class SubscriptionsController {
    private readonly subscriptionsService;
    constructor(subscriptionsService: SubscriptionsService);
    create(createSubscriptionDto: CreateSubscriptionDto): Promise<import("../../entities/subscription.entity").Subscription>;
    findAll(skip?: number, take?: number): Promise<[import("../../entities/subscription.entity").Subscription[], number]>;
    findByPlan(plan: SubscriptionPlan, skip?: number): Promise<import("../../entities/subscription.entity").Subscription[]>;
    findByStatus(status: SubscriptionStatus, skip?: number): Promise<import("../../entities/subscription.entity").Subscription[]>;
    getStats(): Promise<{
        total: number;
        byStatus: Record<string, number>;
        byPlan: Record<string, number>;
    }>;
    findOne(id: string): Promise<import("../../entities/subscription.entity").Subscription>;
    update(id: string, updateSubscriptionDto: UpdateSubscriptionDto): Promise<import("../../entities/subscription.entity").Subscription>;
    updateStatus(id: string, { status }: {
        status: SubscriptionStatus;
    }): Promise<import("../../entities/subscription.entity").Subscription>;
    delete(id: string): Promise<void>;
}
