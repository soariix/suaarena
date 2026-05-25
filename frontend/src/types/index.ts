export type UserRole = 'user' | 'organizer' | 'gatekeeper' | 'admin'
export type EventType = 'show' | 'vaquejada' | 'festival'
export type TicketStatus = 'active' | 'used' | 'transferred' | 'cancelled'
export type OrderStatus = 'pending' | 'paid' | 'cancelled' | 'refunded'
export type PaymentMethod = 'pix' | 'credit_card' | 'debit_card'
export type BatchStatus = 'active' | 'sold_out' | 'expired' | 'upcoming'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: UserRole
  cpf?: string
  createdAt: string
}

export interface Artist {
  id: string
  name: string
  bio?: string
  avatar?: string
  genre?: string
  instagram?: string
  spotify?: string
  events?: Event[]
}

export interface Event {
  id: string
  title: string
  description: string
  type: EventType
  date: string
  endDate?: string
  location: string
  address: string
  city: string
  state: string
  latitude?: number
  longitude?: number
  coverImage?: string
  bannerImage?: string
  capacity: number
  isFeatured: boolean
  isPublished: boolean
  organizerId: string
  organizer?: User
  artists?: Artist[]
  batches?: TicketBatch[]
  lowestPrice?: number
  soldCount?: number
  createdAt: string
}

export interface TicketBatch {
  id: string
  eventId: string
  name: string
  description?: string
  price: number
  quantity: number
  sold: number
  status: BatchStatus
  startDate: string
  endDate: string
  sortOrder: number
}

export interface Ticket {
  id: string
  orderId: string
  batchId: string
  batch?: TicketBatch
  eventId: string
  event?: Event
  userId: string
  user?: User
  qrCode: string
  status: TicketStatus
  seatNumber?: string
  checkedInAt?: string
  transferredToId?: string
  createdAt: string
}

export interface Order {
  id: string
  userId: string
  eventId: string
  event?: Event
  tickets?: Ticket[]
  totalAmount: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  pixQrCode?: string
  pixCode?: string
  cardLastFour?: string
  paidAt?: string
  createdAt: string
}

export interface Favorite {
  id: string
  userId: string
  eventId: string
  event?: Event
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'alert'
  isRead: boolean
  createdAt: string
}

export interface DashboardStats {
  totalEvents: number
  totalTicketsSold: number
  totalRevenue: number
  upcomingEvents: number
  recentOrders: Order[]
  salesByEvent: { eventId: string; eventTitle: string; sold: number; revenue: number }[]
  checkInRate: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiError {
  message: string
  statusCode: number
  error?: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
}

export interface EventFilters {
  search?: string
  type?: EventType
  city?: string
  state?: string
  dateFrom?: string
  dateTo?: string
  priceMin?: number
  priceMax?: number
  lat?: number
  lng?: number
  radius?: number
  page?: number
  limit?: number
}
