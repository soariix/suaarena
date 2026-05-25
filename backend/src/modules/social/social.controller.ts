import { Controller, Get, Post, Delete, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { SocialService } from './social.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { CurrentUser } from '../auth/decorators/current-user.decorator'
import { User } from '../../entities/user.entity'

@ApiTags('favorites')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('favorites')
export class SocialController {
  constructor(private socialService: SocialService) {}

  @Get()
  findAll(@CurrentUser() user: User) {
    return this.socialService.findFavorites(user.id)
  }

  @Post(':eventId')
  add(@Param('eventId') eventId: string, @CurrentUser() user: User) {
    return this.socialService.addFavorite(user.id, eventId)
  }

  @Delete(':eventId')
  remove(@Param('eventId') eventId: string, @CurrentUser() user: User) {
    return this.socialService.removeFavorite(user.id, eventId)
  }
}
