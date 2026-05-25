import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { TicketBatchesService } from './ticket-batches.service'
import { CreateBatchDto } from './dto/batch.dto'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Roles, Public } from '../auth/decorators/auth.decorators'
import { UserRole } from '../../entities/user.entity'

@ApiTags('batches')
@Controller('events/:eventId/batches')
export class TicketBatchesController {
  constructor(private batchesService: TicketBatchesService) {}

  @Public()
  @Get()
  findAll(@Param('eventId') eventId: string) {
    return this.batchesService.findByEvent(eventId)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ORGANIZER, UserRole.ADMIN)
  @ApiBearerAuth()
  @Post()
  create(@Param('eventId') eventId: string, @Body() dto: CreateBatchDto) {
    return this.batchesService.create(eventId, dto)
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ORGANIZER, UserRole.ADMIN)
  @ApiBearerAuth()
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.batchesService.remove(id)
  }
}
