import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { message: string; timestamp: string } {
    return {
      message: 'WAPE ERP Backend API is running!',
      timestamp: new Date().toISOString(),
    };
  }
}
