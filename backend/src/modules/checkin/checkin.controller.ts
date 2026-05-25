import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { TicketsService } from '../tickets/tickets.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Roles } from '../auth/decorators/auth.decorators'
import { CurrentUser } from '../auth/decorators/current-user.decorator'
import { User, UserRole } from '../../entities/user.entity'

@ApiTags('checkin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.GATEKEEPER, UserRole.ORGANIZER, UserRole.ADMIN)
@Controller('checkin')
export class CheckInController {
  constructor(private ticketsService: TicketsService) {}

  @Get('events/:eventId')
  getStats(@Param('eventId') eventId: string) {
    return this.ticketsService.getEventCheckIns(eventId)
  }

  @Post()
  checkIn(@Body('qrCode') qrCode: string, @CurrentUser() user: User) {
    return this.ticketsService.checkIn(qrCode, user.id)
  }
}
