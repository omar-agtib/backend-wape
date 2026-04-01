import {
  IsString,
  IsArray,
  IsDateString,
  IsNumber,
  IsOptional,
  IsUUID,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class InvoiceItemDto {
  @ApiProperty({ example: 'Development Services' })
  @IsString()
  description!: string;

  @ApiProperty({ example: 40, minimum: 1 })
  @IsNumber()
  @Min(1)
  quantity!: number;

  @ApiProperty({ example: 150.0, minimum: 0 })
  @IsNumber()
  @Min(0)
  unitPrice!: number;

  @ApiProperty({ example: 6000.0 })
  @IsNumber()
  total!: number;
}

export class CreateInvoiceDto {
  @ApiProperty({ example: 'INV-2024-001' })
  @IsString()
  invoiceNumber!: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  projectId?: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  createdById!: string;

  @ApiProperty({ type: String, format: 'date', example: '2024-01-15' })
  @IsDateString()
  invoiceDate!: string;

  @ApiProperty({ type: String, format: 'date', example: '2024-02-15' })
  @IsDateString()
  dueDate!: string;

  @ApiProperty({ type: [InvoiceItemDto] })
  @IsArray()
  items!: InvoiceItemDto[];

  @ApiProperty({ example: 10, minimum: 0, maximum: 100 })
  @IsNumber()
  @Min(0)
  taxRate!: number;

  @ApiPropertyOptional({ example: 'Payment terms included' })
  @IsOptional()
  @IsString()
  notes?: string;
}
