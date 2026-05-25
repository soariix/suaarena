import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, OneToMany, JoinColumn,
} from 'typeorm'
import { Event } from './event.entity'
import { Ticket } from './ticket.entity'

export enum BatchStatus {
  SCHEDULED = 'scheduled',
  ACTIVE = 'active',
  SOLD_OUT = 'sold_out',
  ENDED = 'ended',
}

@Entity('ticket_batches')
export class TicketBatch {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  name: string

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number

  @Column({ type: 'int' })
  quantity: number

  @Column({ type: 'int', default: 0 })
  sold: number

  @Column({ type: 'enum', enum: BatchStatus, default: BatchStatus.SCHEDULED })
  status: BatchStatus

  @Column({ type: 'timestamptz' })
  startDate: Date

  @Column({ type: 'timestamptz' })
  endDate: Date

  @Column()
  eventId: string

  @ManyToOne(() => Event, (event) => event.batches)
  @JoinColumn({ name: 'eventId' })
  event: Event

  @OneToMany(() => Ticket, (ticket) => ticket.batch)
  tickets: Ticket[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
