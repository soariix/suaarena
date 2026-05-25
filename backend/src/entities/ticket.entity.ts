import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, JoinColumn,
} from 'typeorm'
import { User } from './user.entity'
import { Event } from './event.entity'
import { TicketBatch } from './ticket-batch.entity'
import { Order } from './order.entity'

export enum TicketStatus {
  RESERVED = 'reserved',
  PAID = 'paid',
  USED = 'used',
  CANCELLED = 'cancelled',
  TRANSFERRED = 'transferred',
}

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  userId: string

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User

  @Column()
  eventId: string

  @ManyToOne(() => Event)
  @JoinColumn({ name: 'eventId' })
  event: Event

  @Column()
  batchId: string

  @ManyToOne(() => TicketBatch, (batch) => batch.tickets)
  @JoinColumn({ name: 'batchId' })
  batch: TicketBatch

  @Column({ nullable: true })
  orderId: string

  @ManyToOne(() => Order, (order) => order.tickets, { nullable: true })
  @JoinColumn({ name: 'orderId' })
  order: Order

  @Column({ unique: true })
  qrCode: string

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number

  @Column({ type: 'enum', enum: TicketStatus, default: TicketStatus.RESERVED })
  status: TicketStatus

  @Column({ nullable: true })
  checkedInAt: Date

  @Column({ nullable: true })
  checkedInBy: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
