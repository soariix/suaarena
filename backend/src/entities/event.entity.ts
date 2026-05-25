import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, OneToMany, ManyToMany, JoinTable, JoinColumn,
} from 'typeorm'
import { User } from './user.entity'
import { TicketBatch } from './ticket-batch.entity'
import { EventArtist } from './event-artist.entity'

export enum EventType {
  SHOW = 'show',
  VAQUEJADA = 'vaquejada',
  FESTIVAL = 'festival',
}

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  title: string

  @Column({ type: 'text' })
  description: string

  @Column({ type: 'enum', enum: EventType })
  type: EventType

  @Column({ type: 'timestamptz' })
  date: Date

  @Column({ type: 'timestamptz', nullable: true })
  endDate: Date

  @Column()
  location: string

  @Column()
  address: string

  @Column()
  city: string

  @Column({ length: 2 })
  state: string

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude: number

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude: number

  @Column({ nullable: true })
  coverImage: string

  @Column({ nullable: true })
  bannerImage: string

  @Column({ type: 'int' })
  capacity: number

  @Column({ default: false })
  isFeatured: boolean

  @Column({ default: false })
  isPublished: boolean

  @Column()
  organizerId: string

  @ManyToOne(() => User)
  @JoinColumn({ name: 'organizerId' })
  organizer: User

  @OneToMany(() => TicketBatch, (batch) => batch.event, { cascade: true })
  batches: TicketBatch[]

  @OneToMany(() => EventArtist, (ea) => ea.event, { cascade: true })
  eventArtists: EventArtist[]

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
