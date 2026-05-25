import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, Like, MoreThanOrEqual, Between } from 'typeorm'
import { Event } from '../../entities/event.entity'
import { User, UserRole } from '../../entities/user.entity'
import { CreateEventDto, UpdateEventDto, EventFiltersDto } from './dto/event.dto'

@Injectable()
export class EventsService {
  constructor(@InjectRepository(Event) private eventRepo: Repository<Event>) {}

  async findAll(filters: EventFiltersDto) {
    const page = filters.page ? +filters.page : 1
    const limit = filters.limit ? +filters.limit : 12
    const skip = (page - 1) * limit

    const qb = this.eventRepo.createQueryBuilder('event')
      .leftJoinAndSelect('event.batches', 'batch')
      .leftJoinAndSelect('event.eventArtists', 'ea')
      .leftJoinAndSelect('ea.artist', 'artist')
      .where('event.isPublished = :published', { published: true })
      .orderBy('event.date', 'ASC')
      .skip(skip)
      .take(limit)

    if (filters.search) {
      qb.andWhere('(event.title ILIKE :q OR event.city ILIKE :q)', { q: `%${filters.search}%` })
    }
    if (filters.type) qb.andWhere('event.type = :type', { type: filters.type })
    if (filters.city) qb.andWhere('event.city ILIKE :city', { city: `%${filters.city}%` })
    if (filters.state) qb.andWhere('event.state = :state', { state: filters.state })
    if (filters.dateFrom) qb.andWhere('event.date >= :dateFrom', { dateFrom: filters.dateFrom })
    if (filters.dateTo) qb.andWhere('event.date <= :dateTo', { dateTo: filters.dateTo })

    const [data, total] = await qb.getManyAndCount()
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) }
  }

  async findFeatured() {
    return this.eventRepo.find({
      where: { isFeatured: true, isPublished: true },
      relations: ['batches', 'eventArtists', 'eventArtists.artist'],
      order: { date: 'ASC' },
      take: 6,
    })
  }

  async findNearby(lat: number, lng: number, radius = 100) {
    return this.eventRepo
      .createQueryBuilder('event')
      .where('event.isPublished = true')
      .andWhere(
        `(6371 * acos(cos(radians(:lat)) * cos(radians(event.latitude)) * cos(radians(event.longitude) - radians(:lng)) + sin(radians(:lat)) * sin(radians(event.latitude)))) <= :radius`,
        { lat, lng, radius },
      )
      .leftJoinAndSelect('event.batches', 'batch')
      .orderBy('event.date', 'ASC')
      .take(20)
      .getMany()
  }

  async findById(id: string) {
    const event = await this.eventRepo.findOne({
      where: { id },
      relations: ['batches', 'eventArtists', 'eventArtists.artist', 'organizer'],
    })
    if (!event) throw new NotFoundException('Evento não encontrado')
    return event
  }

  async findMyEvents(organizerId: string) {
    return this.eventRepo.find({
      where: { organizerId },
      relations: ['batches'],
      order: { createdAt: 'DESC' },
    })
  }

  async create(dto: CreateEventDto, user: User) {
    const event = this.eventRepo.create({ ...dto, organizerId: user.id })
    return this.eventRepo.save(event)
  }

  async update(id: string, dto: UpdateEventDto, user: User) {
    const event = await this.findById(id)
    if (event.organizerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException()
    }
    await this.eventRepo.update(id, dto as any)
    return this.findById(id)
  }

  async publish(id: string, user: User) {
    const event = await this.findById(id)
    if (event.organizerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException()
    }
    await this.eventRepo.update(id, { isPublished: true })
    return this.findById(id)
  }

  async remove(id: string, user: User) {
    const event = await this.findById(id)
    if (event.organizerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException()
    }
    await this.eventRepo.remove(event)
    return { success: true }
  }
}
