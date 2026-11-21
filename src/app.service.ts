import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import { UsersService } from './users/users.service.js';
import { RegisterDto } from './auth/dto/register.dto.js';
UsersService
@Injectable()
export class AuthService {
  getHello(): string {
    throw new Error('Method not implemented.');
  }
  constructor(
    private readonly users: UsersService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.users.findByEmail(
      dto.email,
    );

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await argon2.hash(dto.password);

    const user = await this.users.create({
      email: dto.email,
      passwordHash,
    });

    return {
      id: user.id,
      email: user.email,
      roles: user.roles,
    };
  }
}