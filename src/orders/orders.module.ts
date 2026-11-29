import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';
import { OrderOwnershipGuard } from './order-ownership.guard.js';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, OrderOwnershipGuard],
  exports: [OrdersService],
})
export class OrdersModule {}