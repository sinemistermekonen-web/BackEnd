import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import type { AuthUser } from '../auth/auth-user.type.js';

@Injectable()
export class OrderOwnershipGuard implements CanActivate {
  constructor(private readonly orders: OrdersService) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const user: AuthUser = req.user;

    if (user.roles.includes('staff')) return true;

    const id = Number(req.params.id);
    const order = await this.orders.findOne(id);

    if (order.customerId !== user.id) {
      throw new NotFoundException(`Order ${id} not found`);
    }

    req.order = order; // reuse it; do not query twice
    return true;
  }
}