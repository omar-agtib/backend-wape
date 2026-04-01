import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionDto, UpdateSubscriptionDto } from './dto/subscription.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { SubscriptionPlan, SubscriptionStatus } from '../../entities/subscription.entity';

@ApiTags('Subscriptions')
@Controller('v1/subscriptions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new subscription' })
  create(@Body() createSubscriptionDto: CreateSubscriptionDto) {
    return this.subscriptionsService.create(createSubscriptionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all subscriptions' })
  findAll(@Query('skip') skip: number = 0, @Query('take') take: number = 10) {
    return this.subscriptionsService.findAll(skip, take);
  }

  @Get('by-plan/:plan')
  @ApiOperation({ summary: 'Get subscriptions by plan type' })
  findByPlan(@Param('plan') plan: SubscriptionPlan, @Query('skip') skip: number = 0) {
    return this.subscriptionsService.findByPlan(plan, skip);
  }

  @Get('by-status/:status')
  @ApiOperation({ summary: 'Get subscriptions by status' })
  findByStatus(@Param('status') status: SubscriptionStatus, @Query('skip') skip: number = 0) {
    return this.subscriptionsService.findByStatus(status, skip);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get subscription statistics' })
  getStats() {
    return this.subscriptionsService.getSubscriptionStats();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get subscription by ID' })
  findOne(@Param('id') id: string) {
    return this.subscriptionsService.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update subscription' })
  update(@Param('id') id: string, @Body() updateSubscriptionDto: UpdateSubscriptionDto) {
    return this.subscriptionsService.update(id, updateSubscriptionDto);
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update subscription status' })
  updateStatus(@Param('id') id: string, @Body() { status }: { status: SubscriptionStatus }) {
    return this.subscriptionsService.updateStatus(id, status);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete subscription' })
  delete(@Param('id') id: string) {
    return this.subscriptionsService.delete(id);
  }
}
