import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { AppService } from './app.service';

// Best practice: The main controller should be un-prefixed or reserved for application metadata
@Controller() 
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Remove the default getHello() if you don't need it, or keep it.

  /**
   * Health Check Endpoint
   * Returns a 200 OK status with a simple payload.
   * Load balancers or orchestrators can use this.
   */
  @Get('health')
  @HttpCode(HttpStatus.OK)
  // Define a clear return type
  getHealth(): { status: string; timestamp: string } {
    // Simple response indicating the application is running
    return { 
      status: 'ok', 
      timestamp: new Date().toISOString() 
    };
  }
}