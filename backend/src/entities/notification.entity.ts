import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn,
} from 'typeorm'
import { User } from './user.entity'

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  userId: string

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User

  @Column()
  title: string

  @Column({ type: 'text' })
  message: string

  @Column({ nullable: true })
  link: string

  @Column({ default: false })
  read: boolean

  @CreateDateColumn()
  createdAt: Date
}
