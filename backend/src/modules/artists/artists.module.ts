import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ArtistsController } from './artists.controller'
import { ArtistsService } from './artists.service'
import { Artist } from '../../entities/artist.entity'
import { EventArtist } from '../../entities/event-artist.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Artist, EventArtist])],
  controllers: [ArtistsController],
  providers: [ArtistsService],
})
export class ArtistsModule {}
