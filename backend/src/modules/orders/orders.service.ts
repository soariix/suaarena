import {
  Injectable, NotFoundException, BadRequestException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, DataSource } from 'typeorm'
import { v4 as uuidv4 } from 'uuid'
import * as QRCode from 'qrcode'
import { Order, OrderStatus, PaymentMethod } from '../../entities/order.entity'
import { Ticket, TicketStatus } from '../../entities/ticket.entity'
import { TicketBatch, BatchStatus } from '../../entities/ticket-batch.entity'
import { User } from '../../entities/user.entity'
import { CreateOrderDto } from './dto/order.dto'

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Ticket) private ticketRepo: Repository<Ticket>,
    @InjectRepository(TicketBatch) private batchRepo: Repository<TicketBatch>,
    private dataSource: DataSource,
  ) {}

  async create(dto: CreateOrderDto, user: User) {
    return this.dataSource.transaction(async (em) => {
      const batch = await em.findOne(TicketBatch, { where: { id: dto.batchId }, lock: { mode: 'pessimistic_write' } })
      if (!batch) throw new NotFoundException('Lote não encontrado')
      if (batch.status !== BatchStatus.ACTIVE) throw new BadRequestException('Lote indisponível')

      const available = batch.quantity - batch.sold
      if (dto.quantity > available) throw new BadRequestException(`Apenas ${available} ingresso(s) disponível(is)`)

      const total = +batch.price * dto.quantity

      // Create order
      const order = em.create(Order, {
        userId: user.id,
        eventId: dto.eventId,
        total,
        status: OrderStatus.PENDING,
        paymentMethod: dto.paymentMethod,
        pixCode: dto.paymentMethod === PaymentMethod.PIX ? this.generatePixCode(total) : null,
        pixExpiration: dto.paymentMethod === PaymentMethod.PIX ? new Date(Date.now() + 30 * 60 * 1000) : null,
      })
      await em.save(Order, order)

      // Create tickets
      for (let i = 0; i < dto.quantity; i++) {
        const qrCode = await QRCode.toDataURL(uuidv4())
        const ticket = em.create(Ticket, {
          userId: user.id,
          eventId: dto.eventId,
          batchId: batch.id,
          orderId: order.id,
          qrCode,
          price: +batch.price,
          status: TicketStatus.RESERVED,
        })
        await em.save(Ticket, ticket)
      }

      // Update batch sold count
      await em.update(TicketBatch, batch.id, { sold: batch.sold + dto.quantity })
      if (batch.sold + dto.quantity >= batch.quantity) {
        await em.update(TicketBatch, batch.id, { status: BatchStatus.SOLD_OUT })
      }

      return em.findOne(Order, { where: { id: order.id }, relations: ['tickets', 'tickets.batch', 'event'] })
    })
  }

  async findById(id: string) {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: ['tickets', 'tickets.batch', 'event'],
    })
    if (!order) throw new NotFoundException('Pedido não encontrado')
    return order
  }

  async findMyOrders(userId: string) {
    return this.orderRepo.find({
      where: { userId },
      relations: ['event', 'tickets'],
      order: { createdAt: 'DESC' },
    })
  }

  async confirmPayment(id: string) {
    const order = await this.findById(id)
    if (order.status !== OrderStatus.PENDING) throw new BadRequestException('Pedido já processado')
    await this.orderRepo.update(id, { status: OrderStatus.PAID, paidAt: new Date() })
    await this.ticketRepo.update({ orderId: id }, { status: TicketStatus.PAID })
    return this.findById(id)
  }

  async cancel(id: string, userId: string) {
    const order = await this.findById(id)
    if (order.userId !== userId) throw new BadRequestException()
    await this.orderRepo.update(id, { status: OrderStatus.CANCELLED })
    await this.ticketRepo.update({ orderId: id }, { status: TicketStatus.CANCELLED })
    return this.findById(id)
  }

  private generatePixCode(amount: number): string {
    // Simplified mock PIX code (BRCode format)
    return `00020126580014BR.GOV.BCB.PIX0136${uuidv4()}5204000053039865802BR5925SUAARENA PLATAFORMA6009SAO PAULO62070503***6304${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`
  }
}
