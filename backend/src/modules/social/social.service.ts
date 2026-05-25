import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Favorite } from '../../entities/favorite.entity'

@Injectable()
export class SocialService {
  constructor(@InjectRepository(Favorite) private favRepo: Repository<Favorite>) {}

  findFavorites(userId: string) {
    return this.favRepo.find({ where: { userId }, relations: ['event', 'event.batches'] })
  }

  async addFavorite(userId: string, eventId: string) {
    const existing = await this.favRepo.findOne({ where: { userId, eventId } })
    if (existing) return existing
    const fav = this.favRepo.create({ userId, eventId })
    return this.favRepo.save(fav)
  }

  async removeFavorite(userId: string, eventId: string) {
    const fav = await this.favRepo.findOne({ where: { userId, eventId } })
    if (fav) await this.favRepo.remove(fav)
    return { success: true }
  }
}
