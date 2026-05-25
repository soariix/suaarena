import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { OrdersController } from './orders.controller'
import { OrdersService } from './orders.service'
import { Order } from '../../entities/order.entity'
import { Ticket } from '../../entities/ticket.entity'
import { TicketBatch } from '../../entities/ticket-batch.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Order, Ticket, TicketBatch])],
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
