import { PartialType } from '@nestjs/swagger';
import { CreateTaskDto } from './create-task.dto';
import { IsEnum, IsOptional, IsNumber } from 'class-validator';
import { TaskStatus } from 'src/entities/task.entity';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
  @ApiPropertyOptional({
    enum: TaskStatus,
    description: 'Task status',
  })
  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @ApiPropertyOptional({
    example: 50,
    description: 'Task progress percentage',
  })
  @IsNumber()
  @IsOptional()
  progress?: number;

  @ApiPropertyOptional({
    example: 6,
    description: 'Actual hours spent',
  })
  @IsNumber()
  @IsOptional()
  actualHours?: number;
}
