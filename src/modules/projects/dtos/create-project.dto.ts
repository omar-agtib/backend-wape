import { IsNotEmpty, MaxLength, IsOptional, IsDate, IsNumber, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProjectDto {
  @ApiProperty({
    example: 'Q1 Campaign Launch',
    description: 'Project name',
  })
  @IsNotEmpty()
  @MaxLength(255)
  name!: string;

  @ApiPropertyOptional({
    example: 'Launch new marketing campaign',
    description: 'Project description',
  })
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: '2024-01-15',
    description: 'Project start date',
  })
  @IsDate()
  @Type(() => Date)
  startDate!: Date;

  @ApiPropertyOptional({
    example: '2024-03-15',
    description: 'Project end date',
  })
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  endDate?: Date;

  @ApiPropertyOptional({
    example: 50000,
    description: 'Project budget',
  })
  @IsOptional()
  @IsNumber()
  budget?: number;

  @ApiPropertyOptional({
    example: 'New York',
    description: 'Project location',
  })
  @IsOptional()
  location?: string;

  @ApiPropertyOptional({
    example: ['marketing', 'campaign'],
    description: 'Project tags',
  })
  @IsOptional()
  @IsArray()
  tags?: string[];
}
