import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn,
} from 'typeorm'
import { Event } from './event.entity'
import { Artist } from './artist.entity'

@Entity('event_artists')
export class EventArtist {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  eventId: string

  @ManyToOne(() => Event, (event) => event.eventArtists, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'eventId' })
  event: Event

  @Column()
  artistId: string

  @ManyToOne(() => Artist, { eager: true })
  @JoinColumn({ name: 'artistId' })
  artist: Artist

  @Column({ nullable: true })
  order: number

  @CreateDateColumn()
  createdAt: Date
}
