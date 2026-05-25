import { api } from '@/lib/api'
import type { AuthResponse } from '@/types'

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),

  register: (data: { name: string; email: string; password: string; phone?: string; cpf?: string; role?: 'user' | 'organizer' }) =>
    api.post<AuthResponse>('/auth/register', data).then((r) => r.data),

  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }).then((r) => r.data),

  resetPassword: (token: string, password: string) =>
    api.post('/auth/reset-password', { token, password }).then((r) => r.data),

  refreshToken: (refreshToken: string) =>
    api.post<AuthResponse>('/auth/refresh', { refreshToken }).then((r) => r.data),

  getProfile: () =>
    api.get('/auth/me').then((r) => r.data),
}
