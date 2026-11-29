import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { Order } from './order.type.js';
import { OrdersService } from './orders.service.js';
import { OrderOwnershipGuard } from './order-ownership.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}


  @Roles('staff')
  @Get('all')
  listAll() {
    return this.orders.findAll();
  }

  @Roles('customer', 'staff')
  @UseGuards(OrderOwnershipGuard)
  @Get(':id')
  findOne(@Req() req: { order: Order }) {
    return req.order;
  }
}