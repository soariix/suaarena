import { Outlet, NavLink } from 'react-router-dom'
import { LayoutDashboard, Calendar, Ticket, LogOut } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'

export default function OrganizerLayout() {
  const { user, logout } = useAuthStore()
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-navy text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-display font-bold">
            Sua<span className="text-brand-orange">Arena</span>
          </h2>
          <p className="text-white/60 text-sm mt-1">Painel do Organizador</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <NavLink to="/organizer" end className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors ${isActive ? 'bg-brand-orange text-white' : 'text-white/70 hover:bg-white/10'}`}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/organizer/events" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors ${isActive ? 'bg-brand-orange text-white' : 'text-white/70 hover:bg-white/10'}`}>
            <Calendar size={18} /> Eventos
          </NavLink>
          <NavLink to="/organizer/events/1/batches" className="flex items-center gap-3 px-4 py-3 rounded-2xl text-white/70 hover:bg-white/10 transition-colors">
            <Ticket size={18} /> Lotes
          </NavLink>
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-brand-orange flex items-center justify-center font-bold text-sm">
              {user?.name[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-xs text-white/60 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors w-full">
            <LogOut size={16} /> Sair
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
