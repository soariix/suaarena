import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Ticket, TicketStatus } from '../../entities/ticket.entity'
import { User } from '../../entities/user.entity'
import { MailService } from '../mail/mail.service'

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket) private ticketRepo: Repository<Ticket>,
    @InjectRepository(User) private userRepo: Repository<User>,
    private mailService: MailService,
  ) {}

  async findMyTickets(userId: string) {
    return this.ticketRepo.find({
      where: { userId },
      relations: ['event', 'batch'],
      order: { createdAt: 'DESC' },
    })
  }

  async findById(id: string) {
    const ticket = await this.ticketRepo.findOne({
      where: { id },
      relations: ['event', 'batch', 'user'],
    })
    if (!ticket) throw new NotFoundException('Ingresso não encontrado')
    return ticket
  }

  async validateQr(qrCode: string) {
    const ticket = await this.ticketRepo.findOne({
      where: { qrCode },
      relations: ['event', 'batch', 'user'],
    })
    if (!ticket) return { valid: false, message: 'QR code inválido' }
    if (ticket.status === TicketStatus.USED) return { valid: false, message: 'Ingresso já utilizado', ticket }
    if (ticket.status === TicketStatus.CANCELLED) return { valid: false, message: 'Ingresso cancelado', ticket }
    return { valid: true, message: 'Ingresso válido', ticket }
  }

  async checkIn(qrCode: string, gatekeeperId: string) {
    const ticket = await this.ticketRepo.findOne({
      where: { qrCode },
      relations: ['event', 'batch', 'user'],
    })
    if (!ticket) throw new NotFoundException('Ingresso não encontrado')
    if (ticket.status === TicketStatus.USED) throw new BadRequestException('Ingresso já utilizado')
    if (ticket.status !== TicketStatus.PAID) throw new BadRequestException('Ingresso não está pago')

    await this.ticketRepo.update(ticket.id, {
      status: TicketStatus.USED,
      checkedInAt: new Date(),
      checkedInBy: gatekeeperId,
    })
    return this.findById(ticket.id)
  }

  async getEventCheckIns(eventId: string) {
    const total = await this.ticketRepo.count({ where: { eventId, status: TicketStatus.PAID } })
    const checked = await this.ticketRepo.count({ where: { eventId, status: TicketStatus.USED } })
    const tickets = await this.ticketRepo.find({
      where: { eventId, status: TicketStatus.USED },
      relations: ['user', 'batch'],
      order: { checkedInAt: 'DESC' },
      take: 50,
    })
    return { total: total + checked, checked, tickets }
  }

  async transferTicket(ticketId: string, currentUserId: string, recipientEmail: string) {
    const ticket = await this.ticketRepo.findOne({
      where: { id: ticketId, userId: currentUserId },
      relations: ['event', 'batch', 'user'],
    })
    if (!ticket) throw new NotFoundException('Ingresso não encontrado')
    if (ticket.status !== TicketStatus.PAID) {
      throw new BadRequestException('Apenas ingressos pagos podem ser transferidos')
    }

    const recipient = await this.userRepo.findOne({ where: { email: recipientEmail } })
    if (!recipient) throw new NotFoundException('Nenhum usuário encontrado com esse e-mail')
    if (recipient.id === currentUserId) {
      throw new BadRequestException('Não é possível transferir para si mesmo')
    }

    // Marcar ingresso original como transferido
    await this.ticketRepo.update(ticket.id, { status: TicketStatus.TRANSFERRED })

    // Criar novo ingresso para o destinatário
    const newTicket = this.ticketRepo.create({
      userId: recipient.id,
      eventId: ticket.eventId,
      batchId: ticket.batchId,
      orderId: ticket.orderId,
      qrCode: ticket.qrCode,
      price: ticket.price,
      status: TicketStatus.PAID,
    })
    const saved = await this.ticketRepo.save(newTicket)

    // Notificar por e-mail
    const eventDate = ticket.event?.date
      ? new Date(ticket.event.date).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' })
      : ''
    await this.mailService.sendTicketTransfer(
      ticket.user?.name ?? 'Alguém',
      recipient.email,
      recipient.name,
      ticket.event?.title ?? 'Evento',
      eventDate,
    )

    return saved
  }
}
