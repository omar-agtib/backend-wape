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
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dtos/create-project.dto';
import { UpdateProjectDto } from './dtos/update-project.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/user.decorator';
import { User } from 'src/entities/user.entity';
import { ProjectStatus } from 'src/entities/project.entity';

@ApiTags('Projects')
@ApiBearerAuth('JWT')
@Controller('v1/projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new project' })
  create(@Body() createProjectDto: CreateProjectDto, @CurrentUser() user: User) {
    return this.projectsService.create(createProjectDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all projects' })
  @ApiQuery({ name: 'skip', required: false, type: Number })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: ProjectStatus })
  async findAll(
    @Query('skip') skip: string = '0',
    @Query('take') take: string = '10',
    @Query('status') status?: ProjectStatus,
  ) {
    const [projects, total] = await this.projectsService.findAll(parseInt(skip), parseInt(take), status);
    return { data: projects, total, skip: parseInt(skip), take: parseInt(take) };
  }

  @Get('/user/my-projects')
  @ApiOperation({ summary: 'Get current user projects' })
  async getUserProjects(@Query('skip') skip: string = '0', @Query('take') take: string = '10', @CurrentUser() user: User) {
    const [projects, total] = await this.projectsService.getUserProjects(user.id, parseInt(skip), parseInt(take));
    return { data: projects, total };
  }

  @Get('/search/:query')
  @ApiOperation({ summary: 'Search projects' })
  searchProjects(@Param('query') query: string) {
    return this.projectsService.searchProjects(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get project by ID' })
  findOne(@Param('id') id: string) {
    return this.projectsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update project' })
  update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto) {
    return this.projectsService.update(id, updateProjectDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete project' })
  delete(@Param('id') id: string) {
    return this.projectsService.delete(id);
  }

  @Patch(':id/progress')
  @ApiOperation({ summary: 'Update project progress' })
  updateProgress(@Param('id') id: string, @Body() body: { progress: number }) {
    return this.projectsService.updateProgress(id, body.progress);
  }
}
