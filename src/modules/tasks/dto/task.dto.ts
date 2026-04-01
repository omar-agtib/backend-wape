import { IsString, IsOptional, IsEnum, IsDate, IsNumber, MinLength, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TaskStatus, TaskPriority } from '../../../entities/task.entity';
import { Type } from 'class-transformer';

export class CreateTaskDto {
  @ApiProperty({ example: 'Setup Database' })
  @IsString()
  @MinLength(3)
  title!: string;

  @ApiProperty({ example: 'Setup PostgreSQL database with migrations' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsUUID()
  projectId!: string;

  @ApiProperty({ example: 'todo', enum: TaskStatus })
  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @ApiProperty({ example: 'high', enum: TaskPriority })
  @IsEnum(TaskPriority)
  @IsOptional()
  priority?: TaskPriority;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dueDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsUUID()
  assigneeId?: string;

  @ApiProperty({ example: 0 })
  @IsOptional()
  @IsNumber()
  progress?: number;

  @ApiProperty({ example: 8 })
  @IsOptional()
  @IsNumber()
  estimatedHours?: number;

  @ApiProperty({ example: 'database,backend' })
  @IsOptional()
  @IsString()
  tags?: string;
}

export class UpdateTaskDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @ApiProperty()
  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;

  @ApiProperty()
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dueDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsUUID()
  assigneeId?: string;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  progress?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  estimatedHours?: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  actualHours?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  tags?: string;
}
