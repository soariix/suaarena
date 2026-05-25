import { api } from '@/lib/api'
import type { Order, PaymentMethod, PaginatedResponse } from '@/types'

export const ordersService = {
  create: (data: { eventId: string; batchId: string; quantity: number; paymentMethod: PaymentMethod }) =>
    api.post<Order>('/orders', data).then((r) => r.data),

  getById: (id: string) =>
    api.get<Order>(`/orders/${id}`).then((r) => r.data),

  getMyOrders: (page = 1) =>
    api.get<PaginatedResponse<Order>>('/orders/mine', { params: { page } }).then((r) => r.data),

  confirmPayment: (orderId: string) =>
    api.post<Order>(`/orders/${orderId}/confirm`).then((r) => r.data),

  cancel: (orderId: string) =>
    api.delete<Order>(`/orders/${orderId}`).then((r) => r.data),
}
