import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): number {  // Intentional type error - should return string but declares number
    return 'Hello World! This is a simple NestJS application ready for PaaS deployment.';  // Returns string instead of number
  }

  getVersion(): string {
    // Intentional runtime error - accessing property of undefined
    const obj = undefined;
    return obj.version;
  }

  getEnvironment(): string {
    // Intentional error - calling non-existent method
    return process.env.NODE_ENV.invalidMethod() || 'development';
  }
} 