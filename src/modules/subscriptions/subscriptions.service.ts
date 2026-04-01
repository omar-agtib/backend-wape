import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Subscription,
  SubscriptionPlan,
  SubscriptionStatus,
} from 'src/entities/subscription.entity';
import { CreateSubscriptionDto, UpdateSubscriptionDto } from './dto/subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>,
  ) {}

  // ✅ FIX 1: renamed createSubscription → create; accepts DTO directly
  async create(data: CreateSubscriptionDto): Promise<Subscription> {
    const subscription = this.subscriptionRepository.create(data);
    return this.subscriptionRepository.save(subscription);
  }

  async findAll(skip = 0, take = 10): Promise<[Subscription[], number]> {
    return this.subscriptionRepository.findAndCount({
      skip: Number(skip),
      take: Number(take),
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Subscription> {
    const subscription = await this.subscriptionRepository.findOne({ where: { id } });
    if (!subscription) throw new NotFoundException(`Subscription not found`);
    return subscription;
  }

  // ✅ FIX 2: accepts DTO directly
  async update(id: string, data: UpdateSubscriptionDto): Promise<Subscription> {
    await this.subscriptionRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    const subscription = await this.findById(id);
    await this.subscriptionRepository.remove(subscription);
  }

  // ✅ FIX 3: renamed getSubscriptionsByPlan → findByPlan; added skip param
  async findByPlan(plan: SubscriptionPlan, skip = 0): Promise<Subscription[]> {
    return this.subscriptionRepository.find({
      where: { plan },
      skip: Number(skip),
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ FIX 4: new method — was missing entirely
  async findByStatus(status: SubscriptionStatus, skip = 0): Promise<Subscription[]> {
    return this.subscriptionRepository.find({
      where: { status },
      skip: Number(skip),
      order: { createdAt: 'DESC' },
    });
  }

  // ✅ FIX 5: new method — was missing entirely
  async updateStatus(id: string, status: SubscriptionStatus): Promise<Subscription> {
    const subscription = await this.findById(id);
    subscription.status = status;
    if (status === SubscriptionStatus.CANCELLED) {
      subscription.endDate = new Date();
    }
    return this.subscriptionRepository.save(subscription);
  }

  // ✅ FIX 6: new method — was missing entirely
  async getSubscriptionStats(): Promise<{
    total: number;
    byStatus: Record<string, number>;
    byPlan: Record<string, number>;
  }> {
    const subscriptions = await this.subscriptionRepository.find();

    const byStatus = subscriptions.reduce(
      (acc, sub) => {
        acc[sub.status] = (acc[sub.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    const byPlan = subscriptions.reduce(
      (acc, sub) => {
        acc[sub.plan] = (acc[sub.plan] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    return { total: subscriptions.length, byStatus, byPlan };
  }

  // — unchanged helpers below —
  async findByOrganizationId(organizationId: string): Promise<Subscription> {
    const subscription = await this.subscriptionRepository.findOne({ where: { organizationId } });
    if (!subscription) throw new NotFoundException(`Subscription not found for organization`);
    return subscription;
  }

  async upgradeSubscription(id: string, newPlan: SubscriptionPlan): Promise<Subscription> {
    const subscription = await this.findById(id);
    subscription.plan = newPlan;
    subscription.renewalDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    return this.subscriptionRepository.save(subscription);
  }

  async cancelSubscription(id: string): Promise<Subscription> {
    return this.updateStatus(id, SubscriptionStatus.CANCELLED); // reuses updateStatus
  }

  async checkRenewal(): Promise<Subscription[]> {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    return this.subscriptionRepository
      .createQueryBuilder('sub')
      .where('sub.renewalDate BETWEEN :today AND :tomorrow', { today, tomorrow })
      .getMany();
  }
}
