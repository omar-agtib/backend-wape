import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dtos/create-task.dto';
import { UpdateTaskDto } from './dtos/update-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { User } from 'src/entities/user.entity';
import { TaskStatus } from 'src/entities/task.entity';

@ApiTags('Tasks')
@ApiBearerAuth('JWT')
@Controller('v1/tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new task' })
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks with filters' })
  async findAll(
    @Query('skip') skip: string = '0',
    @Query('take') take: string = '10',
    @Query('status') status?: TaskStatus,
    @Query('priority') priority?: string,
    @Query('projectId') projectId?: string,
  ) {
    const [tasks, total] = await this.tasksService.findAll(parseInt(skip), parseInt(take), {
      status,
      priority,
      projectId,
    });
    return { data: tasks, total };
  }

  @Get('/assigned/me')
  @ApiOperation({ summary: 'Get tasks assigned to current user' })
  getMyTasks(@CurrentUser() user: User) {
    return this.tasksService.findByAssignee(user.id);
  }

  @Get('/project/:projectId')
  @ApiOperation({ summary: 'Get tasks by project' })
  async getProjectTasks(@Param('projectId') projectId: string, @Query('skip') skip: string = '0', @Query('take') take: string = '10') {
    const [tasks, total] = await this.tasksService.findByProject(projectId, parseInt(skip), parseInt(take));
    return { data: tasks, total };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get task by ID' })
  findOne(@Param('id') id: string) {
    return this.tasksService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update task' })
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete task' })
  delete(@Param('id') id: string) {
    return this.tasksService.delete(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update task status' })
  updateStatus(@Param('id') id: string, @Body() body: { status: TaskStatus }) {
    return this.tasksService.updateStatus(id, body.status);
  }
}
