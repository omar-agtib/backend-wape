import { IsString, IsOptional, IsNumber, MinLength, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStockDto {
  @ApiProperty({ example: 'SKU-001' })
  @IsString()
  @MinLength(3)
  sku!: string;

  @ApiProperty({ example: 'Laptop Dell XPS 13' })
  @IsString()
  @MinLength(3)
  name!: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Electronics' })
  @IsString()
  category!: string;

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(0)
  quantity!: number;

  @ApiProperty({ example: 10 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minimumQuantity?: number;

  @ApiProperty({ example: 200 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maximumQuantity?: number;

  @ApiProperty({ example: 800.5 })
  @IsNumber()
  @Min(0)
  unitPrice!: number;

  @ApiProperty({ example: 1200.0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  sellingPrice?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  supplier?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  location?: string;
}

export class UpdateStockDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  category?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @Min(0)
  quantity?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @Min(0)
  minimumQuantity?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @Min(0)
  maximumQuantity?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @Min(0)
  unitPrice?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  @Min(0)
  sellingPrice?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  supplier?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  location?: string;
}
