import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Event } from '../../entities/event.entity'
import { Order, OrderStatus } from '../../entities/order.entity'
import { Ticket, TicketStatus } from '../../entities/ticket.entity'

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Event) private eventRepo: Repository<Event>,
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Ticket) private ticketRepo: Repository<Ticket>,
  ) {}

  async getOrganizerStats(organizerId: string) {
    const events = await this.eventRepo.count({ where: { organizerId } })
    const myEventIds = (await this.eventRepo.find({ where: { organizerId }, select: ['id'] })).map((e) => e.id)

    if (!myEventIds.length) return { events, tickets: 0, revenue: 0, checkInRate: 0 }

    const tickets = await this.ticketRepo
      .createQueryBuilder('t')
      .where('t.eventId IN (:...ids)', { ids: myEventIds })
      .andWhere('t.status IN (:...statuses)', { statuses: [TicketStatus.PAID, TicketStatus.USED] })
      .getCount()

    const revenueResult = await this.orderRepo
      .createQueryBuilder('o')
      .select('SUM(o.total)', 'total')
      .where('o.eventId IN (:...ids)', { ids: myEventIds })
      .andWhere('o.status = :status', { status: OrderStatus.PAID })
      .getRawOne()

    const used = await this.ticketRepo
      .createQueryBuilder('t')
      .where('t.eventId IN (:...ids)', { ids: myEventIds })
      .andWhere('t.status = :status', { status: TicketStatus.USED })
      .getCount()

    const checkInRate = tickets > 0 ? (used / tickets) * 100 : 0

    return {
      events,
      tickets,
      revenue: parseFloat(revenueResult?.total ?? '0'),
      checkInRate: Math.round(checkInRate),
    }
  }

  async getEventStats(eventId: string) {
    const tickets = await this.ticketRepo
      .createQueryBuilder('t')
      .select(['t.batchId as batchId', 'COUNT(*) as count', 'SUM(t.price) as revenue'])
      .where('t.eventId = :eventId', { eventId })
      .andWhere('t.status IN (:...statuses)', { statuses: [TicketStatus.PAID, TicketStatus.USED] })
      .groupBy('t.batchId')
      .getRawMany()

    const checkedIn = await this.ticketRepo.count({ where: { eventId, status: TicketStatus.USED } })
    return { byBatch: tickets, checkedIn }
  }
}
