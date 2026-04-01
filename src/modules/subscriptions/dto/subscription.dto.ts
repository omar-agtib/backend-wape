import { IsString, IsOptional, IsEnum, IsDate, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SubscriptionPlan, SubscriptionStatus } from '../../../entities/subscription.entity';
import { Type } from 'class-transformer';

export class CreateSubscriptionDto {
  @ApiProperty({ example: 'SUB-123456' })
  @IsString()
  subscriptionId!: string;

  @ApiProperty({ example: 'professional', enum: SubscriptionPlan })
  @IsEnum(SubscriptionPlan)
  planType!: SubscriptionPlan;

  @ApiProperty({ example: 'active', enum: SubscriptionStatus })
  @IsEnum(SubscriptionStatus)
  @IsOptional()
  status?: SubscriptionStatus;

  @ApiProperty()
  @Type(() => Date)
  @IsDate()
  startDate!: Date;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;

  @ApiProperty({ example: 99.99 })
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  paymentMethodId?: string;

  @ApiProperty()
  @IsOptional()
  autoRenew?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxUsers?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxProjects?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxStorage?: number;
}

export class UpdateSubscriptionDto {
  @ApiProperty()
  @IsOptional()
  @IsEnum(SubscriptionStatus)
  status?: SubscriptionStatus;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  renewalDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  paymentMethodId?: string;

  @ApiProperty()
  @IsOptional()
  autoRenew?: boolean;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxUsers?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxProjects?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  maxStorage?: number;
}
