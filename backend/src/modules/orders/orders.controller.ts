import { Controller, Get, Post, Patch, Body, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { OrdersService } from './orders.service'
import { CreateOrderDto } from './dto/order.dto'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { CurrentUser } from '../auth/decorators/current-user.decorator'
import { User } from '../../entities/user.entity'

@ApiTags('orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto, @CurrentUser() user: User) {
    return this.ordersService.create(dto, user)
  }

  @Get('mine')
  findMine(@CurrentUser() user: User) {
    return this.ordersService.findMyOrders(user.id)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findById(id)
  }

  @Patch(':id/confirm')
  confirmPayment(@Param('id') id: string) {
    return this.ordersService.confirmPayment(id)
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string, @CurrentUser() user: User) {
    return this.ordersService.cancel(id, user.id)
  }
}
