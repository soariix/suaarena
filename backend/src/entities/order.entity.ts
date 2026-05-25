import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, OneToMany, JoinColumn,
} from 'typeorm'
import { User } from './user.entity'
import { Event } from './event.entity'
import { Ticket } from './ticket.entity'

export enum OrderStatus {
  PENDING = 'pending',
  PAID = 'paid',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum PaymentMethod {
  PIX = 'pix',
  CREDIT_CARD = 'credit_card',
}

@Entity('orders')
export class Order {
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

  @OneToMany(() => Ticket, (ticket) => ticket.order)
  tickets: Ticket[]

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number

  @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
  status: OrderStatus

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod

  @Column({ nullable: true, type: 'text' })
  pixCode: string

  @Column({ nullable: true })
  pixExpiration: Date

  @Column({ nullable: true })
  paidAt: Date

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
