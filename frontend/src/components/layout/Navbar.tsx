import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, MapPin, Ticket, Heart, Bell, User, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-brand-leather/40 shadow-lg"
      style={{ background: 'linear-gradient(180deg, #0D1B2A 0%, #111D2E 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-brown to-brand-orange flex items-center justify-center">
              <Ticket size={16} className="text-white" />
            </div>
            <span className="text-xl font-display font-black text-white tracking-tight">
              Sua<span className="text-brand-orange">Arena</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/events" className={({ isActive }) => `px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-colors ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
              Eventos
            </NavLink>
            <NavLink to="/map" className={({ isActive }) => `flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-colors ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
              <MapPin size={15} /> Mapa
            </NavLink>
            <NavLink to="/register" className={({ isActive }) => `px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-colors ${isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
              Produtor de Eventos
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link to="/favorites" className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors">
                  <Heart size={20} />
                </Link>
                <Link to="/notifications" className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors relative">
                  <Bell size={20} />
                </Link>
                <div className="relative">
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="w-7 h-7 rounded-full bg-brand-orange flex items-center justify-center text-white text-xs font-black">
                      {user?.name[0]?.toUpperCase()}
                    </div>
                    <span className="text-sm font-semibold text-white">{user?.name.split(' ')[0]}</span>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-50">
                      <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-navy hover:bg-gray-50">
                        <User size={16} /> Meu Perfil
                      </Link>
                      <Link to="/my-tickets" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-navy hover:bg-gray-50">
                        <Ticket size={16} /> Meus Ingressos
                      </Link>
                      {(user?.role === 'organizer' || user?.role === 'admin') && (
                        <Link to="/organizer" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-navy hover:bg-gray-50">
                          <LayoutDashboard size={16} /> Painel do Produtor
                        </Link>
                      )}
                      <hr className="my-1 border-gray-100" />
                      <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 w-full text-left">
                        <LogOut size={16} /> Sair
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 rounded-xl text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors tracking-wide">
                  Entrar
                </Link>
                <Link to="/register" className="btn-primary !py-2 !text-xs">
                  Cadastrar
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-xl text-white/80 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10 space-y-1">
            <NavLink to="/events" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>Eventos</NavLink>
            <NavLink to="/map" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>Mapa</NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/my-tickets" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>Meus Ingressos</NavLink>
                <NavLink to="/profile" className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>Perfil</NavLink>
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-900/20">Sair</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-4 py-2.5 rounded-xl text-sm font-medium text-brand-navy hover:bg-gray-100" onClick={() => setIsOpen(false)}>Entrar</Link>
                <Link to="/register" className="block px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-brand-orange" onClick={() => setIsOpen(false)}>Cadastrar</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
