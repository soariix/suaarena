import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { TicketsService } from './tickets.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { CurrentUser } from '../auth/decorators/current-user.decorator'
import { Roles, Public } from '../auth/decorators/auth.decorators'
import { User, UserRole } from '../../entities/user.entity'

@ApiTags('tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Get('mine')
  findMine(@CurrentUser() user: User) {
    return this.ticketsService.findMyTickets(user.id)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketsService.findById(id)
  }

  @Post(':id/transfer')
  transfer(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body('recipientEmail') recipientEmail: string,
  ) {
    return this.ticketsService.transferTicket(id, user.id, recipientEmail)
  }

  @Post('validate')
  @UseGuards(RolesGuard)
  @Roles(UserRole.GATEKEEPER, UserRole.ORGANIZER, UserRole.ADMIN)
  validateQr(@Body('qrCode') qrCode: string) {
    return this.ticketsService.validateQr(qrCode)
  }

  @Post('checkin')
  @UseGuards(RolesGuard)
  @Roles(UserRole.GATEKEEPER, UserRole.ORGANIZER, UserRole.ADMIN)
  checkIn(@Body('qrCode') qrCode: string, @CurrentUser() user: User) {
    return this.ticketsService.checkIn(qrCode, user.id)
  }
}
