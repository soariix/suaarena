import { api } from '@/lib/api'
import type { DashboardStats } from '@/types'

export const dashboardService = {
  getOrganizerStats: () =>
    api.get<DashboardStats>('/dashboard/organizer').then((r) => r.data),

  getEventStats: (eventId: string) =>
    api.get(`/dashboard/events/${eventId}`).then((r) => r.data),
}
