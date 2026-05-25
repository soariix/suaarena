import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
} from 'typeorm'

@Entity('artists')
export class Artist {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  name: string

  @Column({ nullable: true })
  avatar: string

  @Column({ nullable: true, type: 'text' })
  bio: string

  @Column({ nullable: true })
  genre: string

  @Column({ nullable: true })
  instagram: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
