import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Artist } from '../../entities/artist.entity'
import { EventArtist } from '../../entities/event-artist.entity'

@Injectable()
export class ArtistsService {
  constructor(
    @InjectRepository(Artist) private artistRepo: Repository<Artist>,
    @InjectRepository(EventArtist) private eventArtistRepo: Repository<EventArtist>,
  ) {}

  findAll() {
    return this.artistRepo.find({ order: { name: 'ASC' } })
  }

  async findById(id: string) {
    const artist = await this.artistRepo.findOne({ where: { id } })
    if (!artist) throw new NotFoundException('Artista não encontrado')
    return artist
  }

  async findArtistEvents(id: string) {
    const ea = await this.eventArtistRepo.find({ where: { artistId: id }, relations: ['event', 'event.batches'] })
    return ea.map((e) => e.event)
  }

  create(data: Partial<Artist>) {
    const artist = this.artistRepo.create(data)
    return this.artistRepo.save(artist)
  }

  async update(id: string, data: Partial<Artist>) {
    await this.artistRepo.update(id, data)
    return this.findById(id)
  }

  async remove(id: string) {
    const artist = await this.findById(id)
    await this.artistRepo.remove(artist)
    return { success: true }
  }
}
