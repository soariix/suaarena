import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DashboardController } from './dashboard.controller'
import { DashboardService } from './dashboard.service'
import { Event } from '../../entities/event.entity'
import { Order } from '../../entities/order.entity'
import { Ticket } from '../../entities/ticket.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Event, Order, Ticket])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
