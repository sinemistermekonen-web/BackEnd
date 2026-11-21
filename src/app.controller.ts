import { Controller, Get } from '@nestjs/common';
import { AuthService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AuthService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
