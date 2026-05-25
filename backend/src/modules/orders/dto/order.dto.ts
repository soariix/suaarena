import { IsEnum, IsInt, IsUUID, Min } from 'class-validator'
import { PaymentMethod } from '../../../entities/order.entity'

export class CreateOrderDto {
  @IsUUID()
  eventId: string

  @IsUUID()
  batchId: string

  @IsInt()
  @Min(1)
  quantity: number

  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod
}

export class ConfirmPaymentDto {
  @IsUUID()
  orderId: string
}
