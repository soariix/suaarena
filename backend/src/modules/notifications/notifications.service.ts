import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Notification } from '../../entities/notification.entity'

@Injectable()
export class NotificationsService {
  constructor(@InjectRepository(Notification) private repo: Repository<Notification>) {}

  findAll(userId: string) {
    return this.repo.find({ where: { userId }, order: { createdAt: 'DESC' }, take: 50 })
  }

  async markAllRead(userId: string) {
    await this.repo.update({ userId, read: false }, { read: true })
    return { success: true }
  }

  async send(userId: string, title: string, message: string, link?: string) {
    const notif = this.repo.create({ userId, title, message, link })
    return this.repo.save(notif)
  }
}
