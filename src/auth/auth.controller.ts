import {
  Body,
  Controller,
  Get,
  Post,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshDto } from './dto/refresh.dto.js';
import { Public } from './decorators/public.decorator.js';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';


type AuthedRequest = {
  user: {
    id: number;
    email: string;
    roles: string[];
  };
};

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  @Public()
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Public()
  @Post('refresh')
  refresh(@Body() dto: RefreshDto) {
    return this.authService.refresh(dto.refreshToken);
  }
  @ApiBearerAuth()
  @Get('me')
  getMe(@Req() req: AuthedRequest) {
    return req.user;
  }
  @ApiBearerAuth() 
  @Post('logout')
  logout(@Req() req: AuthedRequest) {
    return this.authService.logout(req.user.id);
  }
}
