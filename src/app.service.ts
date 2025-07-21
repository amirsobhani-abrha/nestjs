import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! This is a simple NestJS application ready for PaaS deployment.';
  }

  getVersion(): string {
    return '1.0.0';
  }

  getEnvironment(): string {
    return process.env.NODE_ENV || 'development';
  }
} 