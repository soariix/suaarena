import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CheckInController } from './checkin.controller'
import { TicketsService } from '../tickets/tickets.service'
import { Ticket } from '../../entities/ticket.entity'
import { TicketBatch } from '../../entities/ticket-batch.entity'
import { Event } from '../../entities/event.entity'
import { User } from '../../entities/user.entity'
import { MailModule } from '../mail/mail.module'

@Module({
  imports: [TypeOrmModule.forFeature([Ticket, TicketBatch, Event, User]), MailModule],
  controllers: [CheckInController],
  providers: [TicketsService],
})
export class CheckInModule {}
