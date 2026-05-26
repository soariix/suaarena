import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { MapPin, Calendar, ChevronRight, Search, Ticket, Flame, Music2, Trophy, Mic2, Sparkles, Users, BarChart3 } from 'lucide-react'
import { eventsService } from '@/services/events.service'
import EventCard from '@/components/events/EventCard'
import type { Event } from '@/types'

const MOCK_EVENTS: Event[] = [
  {
    id: 'mock-1',
    title: 'Xand Avião — Turnê do Coração',
    description: 'O maior forrozeiro do Brasil em show imperdível.',
    type: 'show',
    date: '2026-07-12T21:00:00.000Z',
    location: 'Arena Forró Cearense',
    address: 'Av. Bezerra de Menezes, 1000',
    city: 'Fortaleza',
    state: 'CE',
    coverImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    capacity: 5000,
    isFeatured: true,
    isPublished: true,
    organizerId: 'mock',
    lowestPrice: 80,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    title: 'Vaquejada Nacional — Campina Grande',
    description: 'Maior vaquejada do Nordeste com os melhores vaqueiros do Brasil.',
    type: 'vaquejada',
    date: '2026-08-03T08:00:00.000Z',
    location: 'Parque de Vaquejada São João',
    address: 'Rua das Nações, s/n',
    city: 'Campina Grande',
    state: 'PB',
    coverImage: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
    capacity: 8000,
    isFeatured: true,
    isPublished: true,
    organizerId: 'mock',
    lowestPrice: 35,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    title: 'Festival de Inverno — Caruaru',
    description: 'O maior festival cultural do interior pernambucano.',
    type: 'festival',
    date: '2026-07-20T18:00:00.000Z',
    location: 'Parque 18 de Maio',
    address: 'Parque 18 de Maio, s/n',
    city: 'Caruaru',
    state: 'PE',
    coverImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    capacity: 12000,
    isFeatured: true,
    isPublished: true,
    organizerId: 'mock',
    lowestPrice: 60,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-4',
    title: 'Wesley Safadão — Baile da Saudade',
    description: 'Show exclusivo com o rei do forró eletrônico.',
    type: 'show',
    date: '2026-06-28T22:00:00.000Z',
    location: 'WS Experience',
    address: 'Av. Boa Viagem, 500',
    city: 'Recife',
    state: 'PE',
    coverImage: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80',
    capacity: 10000,
    isFeatured: true,
    isPublished: true,
    organizerId: 'mock',
    lowestPrice: 120,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-5',
    title: 'Rodeio Internacional do Sertão',
    description: 'Três dias de emoção, touros e muita adrenalina.',
    type: 'vaquejada',
    date: '2026-09-05T07:00:00.000Z',
    location: 'Arena do Vaqueiro',
    address: 'Estrada do Sertão, km 5',
    city: 'Mossoró',
    state: 'RN',
    coverImage: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80',
    capacity: 6000,
    isFeatured: true,
    isPublished: true,
    organizerId: 'mock',
    lowestPrice: 40,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'mock-6',
    title: 'Calcinha Preta — Show Especial',
    description: 'A banda mais querida do axé em noite especial.',
    type: 'show',
    date: '2026-07-05T21:30:00.000Z',
    location: 'Centro de Convenções',
    address: 'Av. Senador Salgado Filho, 2000',
    city: 'Natal',
    state: 'RN',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    capacity: 3000,
    isFeatured: true,
    isPublished: true,
    organizerId: 'mock',
    lowestPrice: 55,
    createdAt: new Date().toISOString(),
  },
]

function BullIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
      <path d="M5 8c-1.5-2.5-3-2-2.5.5C3 11 5.5 10.5 7 9" />
      <path d="M19 8c1.5-2.5 3-2 2.5.5C21 11 18.5 10.5 17 9" />
      <ellipse cx="12" cy="14" rx="6.5" ry="5.5" />
      <circle cx="9.5" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12.5" r="0.75" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="16.5" rx="2.5" ry="1.5" />
    </svg>
  )
}

const CAT_COLOR = '#8B4513'
const CAT_BG = '#FFFFFF'
const categories = [
  { renderIcon: () => <BullIcon />, label: 'Vaquejada', href: '/events?category=vaquejada' },
  { renderIcon: () => <Music2 size={28} />, label: 'Forró', href: '/events?category=forró' },
  { renderIcon: () => <Trophy size={28} />, label: 'Rodeio', href: '/events?category=rodeio' },
  { renderIcon: () => <Mic2 size={28} />, label: 'Baião', href: '/events?category=baião' },
  { renderIcon: () => <Sparkles size={28} />, label: 'Festival', href: '/events?category=festival' },
  { renderIcon: () => <Flame size={28} />, label: 'Arraiá', href: '/events?category=arraiá' },
]

export default function HomePage() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const { data: featured, isPending } = useQuery({
    queryKey: ['events', 'featured'],
    queryFn: eventsService.getFeatured,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(`/events${search.trim() ? `?search=${encodeURIComponent(search)}` : ''}`)
  }

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative text-white overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #080C12 0%, #1A0800 40%, #3D1100 70%, #7A2800 100%)' }}>

        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }} />

        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-[36rem] h-[36rem] rounded-full opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #C0521F 0%, transparent 70%)' }} />

        {/* Star accents */}
        {[
          { top: '18%', right: '6%',  size: 22, opacity: 0.50 },
          { top: '55%', right: '14%', size: 14, opacity: 0.35 },
          { top: '30%', right: '22%', size: 10, opacity: 0.25 },
        ].map((s, i) => (
          <svg key={i} width={s.size} height={s.size} viewBox="0 0 24 24" fill="#F5C842"
            className="absolute pointer-events-none"
            style={{ top: s.top, right: s.right, opacity: s.opacity }}>
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
        ))}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-black tracking-[0.3em] uppercase mb-4"
              style={{ color: '#F5C842' }}>
              Bilheteria Oficial
            </p>

            <h1 className="text-4xl md:text-6xl font-display font-black leading-[1.05] tracking-tight">
              Seu ingresso<br />
              <span style={{ color: '#F5C842' }}>para grandes eventos</span>
            </h1>

            <p className="text-sm text-white/60 mt-4 max-w-lg leading-relaxed">
              Vaquejadas, rodeios, forró e festivais. Compre com PIX ou cartão e receba o QR Code instantaneamente.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex gap-2 mt-8 max-w-xl">
              <div className="flex-1 relative">
                <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar shows, vaquejadas, artistas, cidades..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/35 focus:outline-none focus:border-amber-400/50 text-sm transition-colors"
                />
              </div>
              <button type="submit"
                className="px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all hover:scale-[1.03] active:scale-95"
                style={{ backgroundColor: '#F5C842', color: '#1A0800' }}>
                Buscar
              </button>
            </form>

            <div className="flex gap-3 mt-5">
              <Link to="/events"
                className="flex items-center gap-2 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm">
                <Ticket size={15} /> Ver Todos os Eventos
              </Link>
              <Link to="/map"
                className="flex items-center gap-2 text-white/55 hover:text-white font-medium px-4 py-2.5 rounded-xl transition-colors text-sm">
                <MapPin size={15} /> Perto de Mim
              </Link>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: '#F9F3E8', clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
      </section>

      {/* ── Em Destaque ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F9F3E8' }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-display font-black tracking-tight" style={{ color: '#1A0800' }}>
                Em Destaque
              </h2>
              <p className="mt-1 text-sm" style={{ color: '#8B4513', opacity: 0.75 }}>
                Os eventos mais aguardados da temporada
              </p>
            </div>
            <Link to="/events"
              className="flex items-center gap-1 font-bold hover:gap-2 transition-all text-sm"
              style={{ color: '#C0521F' }}>
              Ver todos <ChevronRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {isPending && Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden animate-pulse"
                style={{ backgroundColor: 'white', border: '1px solid #E8D5A8' }}>
                <div className="h-44" style={{ backgroundColor: 'rgba(13,27,42,0.12)' }} />
                <div className="p-4 space-y-2.5">
                  <div className="h-3.5 rounded-full" style={{ backgroundColor: 'rgba(139,69,19,0.12)', width: '75%' }} />
                  <div className="h-3 rounded-full" style={{ backgroundColor: 'rgba(139,69,19,0.08)', width: '50%' }} />
                  <div className="h-3 rounded-full" style={{ backgroundColor: 'rgba(139,69,19,0.08)', width: '40%' }} />
                  <div className="pt-2 border-t" style={{ borderColor: '#F3EAD8' }}>
                    <div className="h-3 rounded-full" style={{ backgroundColor: 'rgba(192,82,31,0.15)', width: '45%' }} />
                  </div>
                </div>
              </div>
            ))}
            {!isPending && (featured?.length ? featured.slice(0, 6) : MOCK_EVENTS).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Categorias ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F0E6D2' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xs font-black tracking-[0.3em] uppercase mb-8"
            style={{ color: '#8B4513' }}>
            Escolha sua categoria
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link key={cat.label} to={cat.href}
                className="flex flex-col items-center gap-2.5 py-5 px-3 rounded-2xl transition-all hover:scale-105 hover:shadow-md"
                style={{ backgroundColor: CAT_BG, border: `1.5px solid ${CAT_COLOR}22`, color: CAT_COLOR }}>
                {cat.renderIcon()}
                <span className="text-xs font-bold tracking-wide">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#E8D9B8' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 text-center divide-x divide-amber-900/15">
            {[
              { label: 'Eventos', value: '500+', Icon: Calendar },
              { label: 'Ingressos vendidos', value: '120k+', Icon: Ticket },
              { label: 'Artistas', value: '300+', Icon: Users },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1.5 px-4">
                <s.Icon size={20} className="opacity-50" style={{ color: '#7A2800' }} />
                <p className="text-3xl md:text-4xl font-display font-black" style={{ color: '#7A2800' }}>{s.value}</p>
                <p className="text-xs font-bold tracking-widest uppercase" style={{ color: '#8B4513', opacity: 0.6 }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Produtor ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20"
        style={{ background: 'linear-gradient(135deg, #080C12 0%, #3D1100 50%, #7A2800 100%)' }}>
        {/* Grain */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }} />
        {/* Star accents */}
        {[
          { top: '20%', left: '5%',  size: 20, opacity: 0.40 },
          { top: '65%', left: '88%', size: 16, opacity: 0.35 },
          { top: '40%', left: '93%', size: 24, opacity: 0.30 },
        ].map((s, i) => (
          <svg key={i} width={s.size} height={s.size} viewBox="0 0 24 24" fill="#F5C842"
            className="absolute pointer-events-none"
            style={{ top: s.top, left: s.left, opacity: s.opacity }}>
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
        ))}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
            style={{ backgroundColor: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.3)' }}>
            <BarChart3 size={24} style={{ color: '#F5C842' }} />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white tracking-tight">
            Organiza vaquejadas ou shows?
          </h2>
          <p className="text-white/55 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Gestão de lotes, check-in por QR Code, relatórios em tempo real e controle total dos seus eventos.
          </p>
          <Link to="/register"
            className="inline-flex items-center gap-2 mt-8 font-black px-8 py-4 rounded-xl text-sm tracking-widest uppercase transition-all hover:scale-105 active:scale-95"
            style={{ backgroundColor: '#F5C842', color: '#1A0800' }}>
            <Calendar size={15} /> Quero ser Produtor de Eventos
          </Link>
        </div>
      </section>
    </div>
  )
}

