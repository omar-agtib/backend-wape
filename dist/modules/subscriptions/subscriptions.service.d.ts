import { Repository } from 'typeorm';
import { Subscription, SubscriptionPlan, SubscriptionStatus } from 'src/entities/subscription.entity';
import { CreateSubscriptionDto, UpdateSubscriptionDto } from './dto/subscription.dto';
export declare class SubscriptionsService {
    private readonly subscriptionRepository;
    constructor(subscriptionRepository: Repository<Subscription>);
    create(data: CreateSubscriptionDto): Promise<Subscription>;
    findAll(skip?: number, take?: number): Promise<[Subscription[], number]>;
    findById(id: string): Promise<Subscription>;
    update(id: string, data: UpdateSubscriptionDto): Promise<Subscription>;
    delete(id: string): Promise<void>;
    findByPlan(plan: SubscriptionPlan, skip?: number): Promise<Subscription[]>;
    findByStatus(status: SubscriptionStatus, skip?: number): Promise<Subscription[]>;
    updateStatus(id: string, status: SubscriptionStatus): Promise<Subscription>;
    getSubscriptionStats(): Promise<{
        total: number;
        byStatus: Record<string, number>;
        byPlan: Record<string, number>;
    }>;
    findByOrganizationId(organizationId: string): Promise<Subscription>;
    upgradeSubscription(id: string, newPlan: SubscriptionPlan): Promise<Subscription>;
    cancelSubscription(id: string): Promise<Subscription>;
    checkRenewal(): Promise<Subscription[]>;
}
