import { IsString, IsEnum, IsOptional, IsInt, IsDecimal, IsBoolean, IsDateString } from 'class-validator'
import { EventType } from '../../../entities/event.entity'

export class CreateEventDto {
  @IsString()
  title: string

  @IsString()
  description: string

  @IsEnum(EventType)
  type: EventType

  @IsDateString()
  date: string

  @IsOptional()
  @IsDateString()
  endDate?: string

  @IsString()
  location: string

  @IsString()
  address: string

  @IsString()
  city: string

  @IsString()
  state: string

  @IsOptional()
  latitude?: number

  @IsOptional()
  longitude?: number

  @IsOptional()
  @IsString()
  coverImage?: string

  @IsOptional()
  @IsString()
  bannerImage?: string

  @IsInt()
  capacity: number
}

export class UpdateEventDto extends CreateEventDto {}

export class EventFiltersDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(EventType)
  type?: EventType

  @IsOptional()
  @IsString()
  city?: string

  @IsOptional()
  @IsString()
  state?: string

  @IsOptional()
  @IsDateString()
  dateFrom?: string

  @IsOptional()
  @IsDateString()
  dateTo?: string

  @IsOptional()
  page?: number

  @IsOptional()
  limit?: number
}
