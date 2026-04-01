import { IsString, IsOptional, IsEnum, IsDate, IsNumber, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProjectStatus } from '../../../entities/project.entity';
import { Type } from 'class-transformer';

export class CreateProjectDto {
  @ApiProperty({ example: 'E-Commerce Platform' })
  @IsString()
  @MinLength(3)
  name!: string;

  @ApiProperty({ example: 'Building an e-commerce platform' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'planning', enum: ProjectStatus })
  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  startDate?: Date;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;

  @ApiProperty({ example: 50000 })
  @IsOptional()
  @IsNumber()
  budget?: number;

  @ApiProperty({ example: 'HIGH' })
  @IsOptional()
  @IsString()
  priority?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  category?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  color?: string;
}

export class UpdateProjectDto {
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
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  startDate?: Date;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  budget?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  spent?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  priority?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  category?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  color?: string;
}
