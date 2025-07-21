import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
// Intentional error - importing non-existent module
import { NonExistentModule } from './non-existent-module';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // Intentional runtime error - calling undefined method
    NonExistentModule.doSomething();
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): object {
    // Intentional runtime error - will crash the application
    throw new Error('Intentional error for testing PaaS build failures');
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      message: 'Application is running successfully'
    };
  }

  @Get('info')
  getInfo(): object {
    return {
      name: 'Simple NestJS App',
      version: '1.0.0',
      description: 'A simple NestJS application for PaaS deployment testing',
      environment: process.env.NODE_ENV || 'development'
    };
  }

  @Post('echo')
  postEcho(@Body() body: any): object {
    return {
      message: 'Echo endpoint',
      receivedData: body,
      timestamp: new Date().toISOString()
    };
  }
} 