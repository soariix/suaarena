import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

// Layouts
import MainLayout from '@/layouts/MainLayout'
import AuthLayout from '@/layouts/AuthLayout'
import OrganizerLayout from '@/layouts/OrganizerLayout'
import GatekeeperLayout from '@/layouts/GatekeeperLayout'

// Auth Pages
import LoginPage from '@/pages/auth/LoginPage'
import RegisterPage from '@/pages/auth/RegisterPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'

// Public Pages
import HomePage from '@/pages/public/HomePage'
import EventsPage from '@/pages/public/EventsPage'
import EventDetailPage from '@/pages/public/EventDetailPage'
import MapPage from '@/pages/public/MapPage'
import ArtistPage from '@/pages/public/ArtistPage'

// User Pages
import ProfilePage from '@/pages/user/ProfilePage'
import MyTicketsPage from '@/pages/user/MyTicketsPage'
import TicketWalletPage from '@/pages/user/TicketWalletPage'
import FavoritesPage from '@/pages/user/FavoritesPage'
import NotificationsPage from '@/pages/user/NotificationsPage'
import CheckoutPage from '@/pages/user/CheckoutPage'
import OrderSuccessPage from '@/pages/user/OrderSuccessPage'

// Organizer Pages
import OrgDashboardPage from '@/pages/organizer/DashboardPage'
import OrgEventsPage from '@/pages/organizer/EventsPage'
import OrgEventFormPage from '@/pages/organizer/EventFormPage'
import OrgTicketBatchesPage from '@/pages/organizer/TicketBatchesPage'
import OrgCheckInPage from '@/pages/organizer/CheckInPage'

// Gatekeeper Pages
import GateScanPage from '@/pages/gatekeeper/ScanPage'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function OrganizerRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (user?.role !== 'organizer' && user?.role !== 'admin') return <Navigate to="/" replace />
  return <>{children}</>
}

function GatekeeperRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (user?.role !== 'gatekeeper' && user?.role !== 'organizer' && user?.role !== 'admin') return <Navigate to="/" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>

        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/artists/:id" element={<ArtistPage />} />

          {/* User Protected Routes */}
          <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
          <Route path="/my-tickets" element={<PrivateRoute><MyTicketsPage /></PrivateRoute>} />
          <Route path="/wallet" element={<PrivateRoute><TicketWalletPage /></PrivateRoute>} />
          <Route path="/favorites" element={<PrivateRoute><FavoritesPage /></PrivateRoute>} />
          <Route path="/notifications" element={<PrivateRoute><NotificationsPage /></PrivateRoute>} />
          <Route path="/checkout/:eventId" element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
          <Route path="/order/success/:orderId" element={<PrivateRoute><OrderSuccessPage /></PrivateRoute>} />
        </Route>

        {/* Organizer Routes */}
        <Route path="/organizer" element={<OrganizerRoute><OrganizerLayout /></OrganizerRoute>}>
          <Route index element={<OrgDashboardPage />} />
          <Route path="events" element={<OrgEventsPage />} />
          <Route path="events/new" element={<OrgEventFormPage />} />
          <Route path="events/:id/edit" element={<OrgEventFormPage />} />
          <Route path="events/:id/batches" element={<OrgTicketBatchesPage />} />
          <Route path="events/:id/checkin" element={<OrgCheckInPage />} />
        </Route>

        {/* Gatekeeper Routes */}
        <Route path="/gate" element={<GatekeeperRoute><GatekeeperLayout /></GatekeeperRoute>}>
          <Route index element={<GateScanPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
