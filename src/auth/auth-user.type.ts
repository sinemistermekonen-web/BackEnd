import type { Role } from '../users/users.service.js';

export interface AuthUser {
  id: number;
  email: string;
  roles: Role[];
}