"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const subscription_entity_1 = require("../../entities/subscription.entity");
let SubscriptionsService = class SubscriptionsService {
    constructor(subscriptionRepository) {
        this.subscriptionRepository = subscriptionRepository;
    }
    // ✅ FIX 1: renamed createSubscription → create; accepts DTO directly
    async create(data) {
        const subscription = this.subscriptionRepository.create(data);
        return this.subscriptionRepository.save(subscription);
    }
    async findAll(skip = 0, take = 10) {
        return this.subscriptionRepository.findAndCount({
            skip: Number(skip),
            take: Number(take),
            order: { createdAt: 'DESC' },
        });
    }
    async findById(id) {
        const subscription = await this.subscriptionRepository.findOne({ where: { id } });
        if (!subscription)
            throw new common_1.NotFoundException(`Subscription not found`);
        return subscription;
    }
    // ✅ FIX 2: accepts DTO directly
    async update(id, data) {
        await this.subscriptionRepository.update(id, data);
        return this.findById(id);
    }
    async delete(id) {
        const subscription = await this.findById(id);
        await this.subscriptionRepository.remove(subscription);
    }
    // ✅ FIX 3: renamed getSubscriptionsByPlan → findByPlan; added skip param
    async findByPlan(plan, skip = 0) {
        return this.subscriptionRepository.find({
            where: { plan },
            skip: Number(skip),
            order: { createdAt: 'DESC' },
        });
    }
    // ✅ FIX 4: new method — was missing entirely
    async findByStatus(status, skip = 0) {
        return this.subscriptionRepository.find({
            where: { status },
            skip: Number(skip),
            order: { createdAt: 'DESC' },
        });
    }
    // ✅ FIX 5: new method — was missing entirely
    async updateStatus(id, status) {
        const subscription = await this.findById(id);
        subscription.status = status;
        if (status === subscription_entity_1.SubscriptionStatus.CANCELLED) {
            subscription.endDate = new Date();
        }
        return this.subscriptionRepository.save(subscription);
    }
    // ✅ FIX 6: new method — was missing entirely
    async getSubscriptionStats() {
        const subscriptions = await this.subscriptionRepository.find();
        const byStatus = subscriptions.reduce((acc, sub) => {
            acc[sub.status] = (acc[sub.status] || 0) + 1;
            return acc;
        }, {});
        const byPlan = subscriptions.reduce((acc, sub) => {
            acc[sub.plan] = (acc[sub.plan] || 0) + 1;
            return acc;
        }, {});
        return { total: subscriptions.length, byStatus, byPlan };
    }
    // — unchanged helpers below —
    async findByOrganizationId(organizationId) {
        const subscription = await this.subscriptionRepository.findOne({ where: { organizationId } });
        if (!subscription)
            throw new common_1.NotFoundException(`Subscription not found for organization`);
        return subscription;
    }
    async upgradeSubscription(id, newPlan) {
        const subscription = await this.findById(id);
        subscription.plan = newPlan;
        subscription.renewalDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        return this.subscriptionRepository.save(subscription);
    }
    async cancelSubscription(id) {
        return this.updateStatus(id, subscription_entity_1.SubscriptionStatus.CANCELLED); // reuses updateStatus
    }
    async checkRenewal() {
        const today = new Date();
        const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
        return this.subscriptionRepository
            .createQueryBuilder('sub')
            .where('sub.renewalDate BETWEEN :today AND :tomorrow', { today, tomorrow })
            .getMany();
    }
};
exports.SubscriptionsService = SubscriptionsService;
exports.SubscriptionsService = SubscriptionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(subscription_entity_1.Subscription)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SubscriptionsService);
