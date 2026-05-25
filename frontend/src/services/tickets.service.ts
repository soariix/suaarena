import { api } from '@/lib/api'
import type { Ticket } from '@/types'

export const ticketsService = {
  getMyTickets: () =>
    api.get<Ticket[]>('/tickets/mine').then((r) => r.data),

  getById: (id: string) =>
    api.get<Ticket>(`/tickets/${id}`).then((r) => r.data),

  transfer: (ticketId: string, recipientEmail: string) =>
    api.post<Ticket>(`/tickets/${ticketId}/transfer`, { recipientEmail }).then((r) => r.data),

  // Gatekeeper
  validateQr: (qrCode: string, eventId: string) =>
    api.post<{ valid: boolean; ticket?: Ticket; message: string }>('/tickets/validate', { qrCode, eventId }).then((r) => r.data),

  checkIn: (qrCode: string, eventId: string) =>
    api.post<Ticket>('/tickets/checkin', { qrCode, eventId }).then((r) => r.data),

  getEventCheckIns: (eventId: string) =>
    api.get<{ total: number; checked: number; tickets: Ticket[] }>(`/tickets/event/${eventId}/checkins`).then((r) => r.data),
}
