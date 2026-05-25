import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { SocialController } from './social.controller'
import { SocialService } from './social.service'
import { Favorite } from '../../entities/favorite.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Favorite])],
  controllers: [SocialController],
  providers: [SocialService],
})
export class SocialModule {}
