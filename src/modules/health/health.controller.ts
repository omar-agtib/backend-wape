import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { HealthService } from './health.service';

@ApiTags('Health')
@Controller('api')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('health')
  @ApiOperation({ summary: 'Check API health status' })
  getHealth() {
    return this.healthService.getHealth();
  }

  @Get('status')
  @ApiOperation({ summary: 'Get API status and version' })
  getStatus() {
    return this.healthService.getStatus();
  }
}
