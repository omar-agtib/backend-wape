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
import { ArticlesService } from './articles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from 'src/entities/user.entity';

@ApiTags('Articles')
@ApiBearerAuth('JWT')
@Controller('v1/articles')
@UseGuards(JwtAuthGuard)
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE)
  @ApiOperation({ summary: 'Create article' })
  create(@Body() data: any) {
    return this.articlesService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Get all articles' })
  async findAll(@Query('skip') skip: string = '0', @Query('take') take: string = '10') {
    const [articles, total] = await this.articlesService.findAll(parseInt(skip), parseInt(take));
    return { data: articles, total };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get article by ID' })
  findOne(@Param('id') id: string) {
    return this.articlesService.findById(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update article' })
  update(@Param('id') id: string, @Body() data: any) {
    return this.articlesService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Delete article' })
  delete(@Param('id') id: string) {
    return this.articlesService.delete(id);
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'Get articles by project' })
  findByProject(@Param('projectId') projectId: string) {
    return this.articlesService.findByProject(projectId);
  }

  @Get('status/:status')
  @ApiOperation({ summary: 'Get articles by status' })
  findByStatus(@Param('status') status: string) {
    return this.articlesService.findByStatus(status);
  }
}
