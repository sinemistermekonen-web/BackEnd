import { Injectable, OnModuleInit } from '@nestjs/common';
import * as argon2 from 'argon2';

export const ROLES = ['customer', 'courier', 'restaurant', 'staff'] as const;
export type Role = (typeof ROLES)[number];

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  roles: Role[];
  restaurantId?: number;
  refreshHash: string | null;
}

@Injectable()
export class UsersService implements OnModuleInit {
  private users: User[] = [];
  private nextId = 1;

  async onModuleInit() {
    const passwordHash = await argon2.hash('Password123!');
    const seed: { email: string; roles: Role[]; restaurantId?: number }[] = [
      { email: 'almaz@example.et', roles: ['customer'] },              // id 1
      { email: 'dawit@example.et', roles: ['customer'] },              // id 2
      { email: 'courier@example.et', roles: ['courier'] },             // id 3
      { email: 'restaurant@example.et', roles: ['restaurant'], restaurantId: 1 }, // id 4
      { email: 'staff@example.et', roles: ['staff'] },                 // id 5
    ];
    for (const s of seed) {
      this.users.push({ id: this.nextId++, passwordHash, refreshHash: null, ...s });
    }
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.users.find((u) => u.email === email);
  }

  async findById(id: number): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }

  async create(data: { email: string; passwordHash: string }): Promise<User> {
    const user: User = {
      id: this.nextId++,
      email: data.email,
      passwordHash: data.passwordHash,
      roles: ['customer'],
      refreshHash: null,
    };
    this.users.push(user);
    return user;
  }

  async setRefreshHash(id: number, hash: string | null): Promise<void> {
    const user = await this.findById(id);
    if (user) user.refreshHash = hash;
  }
}