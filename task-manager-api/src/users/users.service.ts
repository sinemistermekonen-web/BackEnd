import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';
import { Role } from '../common/decorators/roles.decorator';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
}

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly logger = new Logger(UsersService.name);
  private users: User[] = [];

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    const email = this.config.get<string>('STAFF_EMAIL');
    const password = this.config.get<string>('STAFF_PASSWORD');
    if (!email || !password) {
      this.logger.warn('STAFF_EMAIL / STAFF_PASSWORD not set; no staff account seeded');
      return;
    }
    this.create({
      name: 'Staff',
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: 'staff',
    });
    this.logger.log('Seeded staff account');
  }

  create(data: Omit<User, 'id'>): User {
    const user: User = { ...data, email: data.email.toLowerCase(), id: randomUUID() };
    this.users.push(user);
    return { ...user };
  }

  findByEmail(email: string): User | undefined {
    const found = this.users.find((u) => u.email === email.toLowerCase());
    return found ? { ...found } : undefined;
  }

  findById(id: string): User | undefined {
    const found = this.users.find((u) => u.id === id);
    return found ? { ...found } : undefined;
  }
}
