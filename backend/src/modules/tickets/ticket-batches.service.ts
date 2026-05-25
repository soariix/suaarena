import { Injectable, NotFoundException, Logger } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, LessThanOrEqual } from 'typeorm'
import { TicketBatch, BatchStatus } from '../../entities/ticket-batch.entity'
import { CreateBatchDto } from './dto/batch.dto'
import { Cron, CronExpression } from '@nestjs/schedule'

@Injectable()
export class TicketBatchesService {
  private readonly logger = new Logger(TicketBatchesService.name)

  constructor(@InjectRepository(TicketBatch) private batchRepo: Repository<TicketBatch>) {}

  async findByEvent(eventId: string) {
    return this.batchRepo.find({ where: { eventId }, order: { startDate: 'ASC' } })
  }

  async create(eventId: string, dto: CreateBatchDto) {
    const batch = this.batchRepo.create({ ...dto, eventId, status: BatchStatus.SCHEDULED, sold: 0 })
    return this.batchRepo.save(batch)
  }

  async remove(id: string) {
    const batch = await this.batchRepo.findOne({ where: { id } })
    if (!batch) throw new NotFoundException()
    await this.batchRepo.remove(batch)
    return { success: true }
  }

  /**
   * Roda a cada minuto:
   * 1. Ativa lotes agendados cuja startDate já chegou
   * 2. Encerra lotes ativos cuja endDate passou
   * 3. Quando um lote fica SOLD_OUT, ativa o próximo lote do mesmo evento
   */
  @Cron(CronExpression.EVERY_MINUTE)
  async syncBatchStatuses() {
    const now = new Date()

    // Ativar lotes agendados que já passaram da data de início
    const toActivate = await this.batchRepo.find({
      where: { status: BatchStatus.SCHEDULED, startDate: LessThanOrEqual(now) },
    })
    for (const batch of toActivate) {
      await this.batchRepo.update(batch.id, { status: BatchStatus.ACTIVE })
      this.logger.log(`Lote ativado automaticamente: ${batch.name} (evento ${batch.eventId})`)
    }

    // Encerrar lotes ativos que passaram da data de fim
    const toEnd = await this.batchRepo.find({
      where: { status: BatchStatus.ACTIVE, endDate: LessThanOrEqual(now) },
    })
    for (const batch of toEnd) {
      await this.batchRepo.update(batch.id, { status: BatchStatus.ENDED })
      this.logger.log(`Lote encerrado automaticamente: ${batch.name} (evento ${batch.eventId})`)
      await this.activateNextBatch(batch.eventId, batch.startDate)
    }

    // Ativar próximo lote quando o atual está esgotado
    const soldOut = await this.batchRepo.find({
      where: { status: BatchStatus.SOLD_OUT },
    })
    for (const batch of soldOut) {
      await this.activateNextBatch(batch.eventId, batch.startDate)
    }
  }

  /**
   * Ativa o próximo lote SCHEDULED de um evento (o que vem após afterDate)
   */
  private async activateNextBatch(eventId: string, afterDate: Date) {
    const nextBatch = await this.batchRepo
      .createQueryBuilder('b')
      .where('b.eventId = :eventId', { eventId })
      .andWhere('b.status = :status', { status: BatchStatus.SCHEDULED })
      .andWhere('b.startDate > :afterDate', { afterDate })
      .orderBy('b.startDate', 'ASC')
      .getOne()

    if (nextBatch) {
      await this.batchRepo.update(nextBatch.id, { status: BatchStatus.ACTIVE })
      this.logger.log(`Próximo lote ativado: ${nextBatch.name} (evento ${eventId})`)
    }
  }
}
