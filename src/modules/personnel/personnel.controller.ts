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
import { PersonnelService } from './personnel.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from 'src/entities/user.entity';

@ApiTags('Personnel')
@ApiBearerAuth('JWT')
@Controller('v1/personnel')
@UseGuards(JwtAuthGuard)
export class PersonnelController {
  constructor(private readonly personnelService: PersonnelService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Create personnel assignment' })
  create(@Body() data: any) {
    return this.personnelService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personnel assignments' })
  async findAll(@Query('skip') skip: string = '0', @Query('take') take: string = '10') {
    const [personnel, total] = await this.personnelService.findAll(parseInt(skip), parseInt(take));
    return { data: personnel, total };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get personnel assignment by ID' })
  findOne(@Param('id') id: string) {
    return this.personnelService.findById(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update personnel assignment' })
  update(@Param('id') id: string, @Body() data: any) {
    return this.personnelService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete personnel assignment' })
  delete(@Param('id') id: string) {
    return this.personnelService.delete(id);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get personnel assignments for user' })
  findByUser(@Param('userId') userId: string) {
    return this.personnelService.findByUserId(userId);
  }

  @Get('department/:department')
  @ApiOperation({ summary: 'Get personnel by department' })
  findByDepartment(@Param('department') department: string) {
    return this.personnelService.findByDepartment(department);
  }
}
