import { api } from '@/lib/api'
import type { Event, PaginatedResponse, EventFilters } from '@/types'

export const eventsService = {
  getAll: (filters?: EventFilters) =>
    api.get<PaginatedResponse<Event>>('/events', { params: filters }).then((r) => r.data),

  getById: (id: string) =>
    api.get<Event>(`/events/${id}`).then((r) => r.data),

  getFeatured: () =>
    api.get<Event[]>('/events/featured').then((r) => r.data),

  getNearby: (lat: number, lng: number, radius = 50) =>
    api.get<Event[]>('/events/nearby', { params: { lat, lng, radius } }).then((r) => r.data),

  // Organizer actions
  create: (data: Partial<Event>) =>
    api.post<Event>('/events', data).then((r) => r.data),

  update: (id: string, data: Partial<Event>) =>
    api.patch<Event>(`/events/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    api.delete(`/events/${id}`).then((r) => r.data),

  publish: (id: string) =>
    api.patch<Event>(`/events/${id}/publish`).then((r) => r.data),

  getMyEvents: () =>
    api.get<Event[]>('/events/mine').then((r) => r.data),
}
