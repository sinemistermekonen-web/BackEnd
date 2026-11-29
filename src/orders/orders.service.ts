import { Injectable, NotFoundException } from '@nestjs/common';
import type { Order } from './order.type.js';

@Injectable()
export class OrdersService {
  private orders: Order[] = [
    { id: 1, customerId: 1, courierId: 3, restaurantId: 1, status: 'PENDING' },
    { id: 2, customerId: 2, courierId: 3, restaurantId: 1, status: 'PENDING' },
    { id: 3, customerId: 1, courierId: 3, restaurantId: 1, status: 'ON_THE_WAY' },
  ];

  async findOne(id: number): Promise<Order> {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return order;
  }

  async findAll(): Promise<Order[]> {
    return this.orders;
  }
}