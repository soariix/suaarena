import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { ArtistsService } from './artists.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Roles, Public } from '../auth/decorators/auth.decorators'
import { UserRole } from '../../entities/user.entity'

@ApiTags('artists')
@Controller('artists')
export class ArtistsController {
  constructor(private artistsService: ArtistsService) {}

  @Public()
  @Get()
  findAll() { return this.artistsService.findAll() }

  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) { return this.artistsService.findById(id) }

  @Public()
  @Get(':id/events')
  events(@Param('id') id: string) { return this.artistsService.findArtistEvents(id) }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Post()
  create(@Body() body: any) { return this.artistsService.create(body) }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) { return this.artistsService.update(id, body) }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Delete(':id')
  remove(@Param('id') id: string) { return this.artistsService.remove(id) }
}
