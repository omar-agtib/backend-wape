import {
  IsString,
  IsOptional,
  IsEnum,
  IsDate,
  IsNumber,
  IsEmail,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { InvoiceStatus } from '../../../entities/invoice.entity';
import { Type } from 'class-transformer';

export class CreateInvoiceDto {
  @ApiProperty({ example: 'INV-2024-001' })
  @IsString()
  @MinLength(3)
  invoiceNumber!: string;

  @ApiProperty()
  @Type(() => Date)
  @IsDate()
  issueDate!: Date;

  @ApiProperty()
  @Type(() => Date)
  @IsDate()
  dueDate!: Date;

  @ApiProperty()
  @IsOptional()
  @IsString()
  customerName?: string;

  @ApiProperty()
  @IsOptional()
  @IsEmail()
  customerEmail?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  customerAddress?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  subtotal?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  taxAmount?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  total?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ example: 'draft', enum: InvoiceStatus })
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;
}

export class UpdateInvoiceDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  invoiceNumber?: string;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  issueDate?: Date;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dueDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsString()
  customerName?: string;

  @ApiProperty()
  @IsOptional()
  @IsEmail()
  customerEmail?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  customerAddress?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  subtotal?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  taxAmount?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  total?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty()
  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;
}
