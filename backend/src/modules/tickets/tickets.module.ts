import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { TicketsController } from './tickets.controller'
import { TicketsService } from './tickets.service'
import { Ticket } from '../../entities/ticket.entity'
import { TicketBatch } from '../../entities/ticket-batch.entity'
import { Event } from '../../entities/event.entity'
import { User } from '../../entities/user.entity'
import { TicketBatchesController } from './ticket-batches.controller'
import { TicketBatchesService } from './ticket-batches.service'
import { MailModule } from '../mail/mail.module'

@Module({
  imports: [TypeOrmModule.forFeature([Ticket, TicketBatch, Event, User]), MailModule],
  controllers: [TicketsController, TicketBatchesController],
  providers: [TicketsService, TicketBatchesService],
  exports: [TicketsService],
})
export class TicketsModule {}
