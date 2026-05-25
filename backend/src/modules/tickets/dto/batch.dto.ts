import { IsString, IsInt, IsDecimal, IsDateString, IsOptional } from 'class-validator'

export class CreateBatchDto {
  @IsString()
  name: string

  price: number

  @IsInt()
  quantity: number

  @IsDateString()
  startDate: string

  @IsDateString()
  endDate: string
}
