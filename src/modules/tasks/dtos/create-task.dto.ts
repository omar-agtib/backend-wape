import {
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsDate,
  IsNumber,
  IsArray,
  IsEnum,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { TaskStatus, TaskPriority } from 'src/entities/task.entity';

export class CreateTaskDto {
  @ApiProperty({
    example: 'Design homepage mockup',
    description: 'Task title',
  })
  @IsNotEmpty()
  @MaxLength(255)
  title!: string;

  @ApiPropertyOptional({
    example: 'Create high-fidelity mockups for homepage',
    description: 'Task description',
  })
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: 'da6d3b91-1bd2-4c5f-96a2-3c2e6d8b5e4f',
    description: 'Project ID',
  })
  @IsUUID()
  projectId!: string;

  @ApiProperty({
    example: '2024-02-15',
    description: 'Task due date',
  })
  @IsDate()
  @Type(() => Date)
  dueDate!: Date;

  @ApiPropertyOptional({
    example: 'high',
    enum: TaskPriority,
    description: 'Task priority',
  })
  @IsEnum(TaskPriority)
  @IsOptional()
  priority?: TaskPriority;

  @ApiPropertyOptional({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Assigned to user ID',
  })
  @IsOptional()
  @IsUUID()
  assignedToId?: string;

  @ApiPropertyOptional({
    example: 8,
    description: 'Estimated hours',
  })
  @IsOptional()
  @IsNumber()
  estimatedHours?: number;

  @ApiPropertyOptional({
    example: ['frontend', 'design'],
    description: 'Task tags',
  })
  @IsOptional()
  @IsArray()
  tags?: string[];
}
