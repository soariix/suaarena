import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { MapPin, Calendar, ChevronRight, Zap } from 'lucide-react'
import { eventsService } from '@/services/events.service'
import EventCard from '@/components/events/EventCard'

const categories = [
  { icon: '🐂', label: 'Vaquejada',  color: '#8B1A1A' },
  { icon: '🎸', label: 'Forró',      color: '#7A2800' },
  { icon: '🤠', label: 'Rodeio',     color: '#5C2008' },
  { icon: '🎺', label: 'Baião',      color: '#8B4513' },
  { icon: '🎪', label: 'Festival',   color: '#1A3A6B' },
  { icon: '🔥', label: 'Arraiá',     color: '#C0521F' },
]

export default function HomePage() {
  const { data: featured } = useQuery({
    queryKey: ['events', 'featured'],
    queryFn: eventsService.getFeatured,
  })

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative text-white overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #080C12 0%, #2A0D04 30%, #5C2008 60%, #C0521F 100%)' }}>

        {/* Textura de grão */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }} />

        {/* Luzes ambiente */}
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full opacity-25 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F5C842 0%, transparent 70%)' }} />
        <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #8C1515 0%, transparent 70%)' }} />

        {/* Estrelas decorativas no hero */}
        {[
          { top: '10%', right: '8%',  size: 28, op: 0.6 },
          { top: '30%', right: '15%', size: 16, op: 0.4 },
          { top: '60%', right: '5%',  size: 20, op: 0.35 },
          { top: '20%', left: '60%',  size: 12, op: 0.3 },
        ].map((s, i) => (
          <svg key={i} width={s.size} height={s.size} viewBox="0 0 24 24" fill="#F5C842"
            className="absolute pointer-events-none"
            style={{ top: s.top, right: (s as any).right, left: (s as any).left, opacity: s.op }}>
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
        ))}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-44">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-8"
              style={{ backgroundColor: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.4)', color: '#F5C842' }}>
              <Zap size={13} fill="#F5C842" /> Ingressos com QR Code instantâneo
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-black leading-[1.0] tracking-tight">
              A pista tá<br />
              <span style={{ color: '#F5C842', WebkitTextStroke: '0px' }}>pegando fogo!</span>
            </h1>

            <p className="text-xl text-white/70 mt-6 max-w-xl leading-relaxed">
              Vaquejadas, rodeios, forró e muito mais do Nordeste.<br />
              Garante teu ingresso com PIX ou cartão agora! 🤠
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link to="/events"
                className="flex items-center justify-center gap-2 font-black px-8 py-4 rounded-2xl text-sm tracking-widest uppercase transition-all"
                style={{ backgroundColor: '#F5C842', color: '#2A0D04' }}>
                🎟️ Ver Eventos
              </Link>
              <Link to="/map"
                className="flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 bg-white/8 hover:bg-white/15 text-white font-bold px-6 py-4 rounded-2xl transition-all tracking-wide uppercase text-sm">
                <MapPin size={16} /> Perto de Mim
              </Link>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0 h-20"
          style={{ background: '#F0E4C4', clipPath: 'ellipse(55% 100% at 50% 100%)' }} />
      </section>

      {/* ── Categorias ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F0E4C4' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-sm font-black tracking-[0.25em] uppercase mb-8"
            style={{ color: '#8B4513' }}>
            Escolha a sua festa
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link key={cat.label} to={`/events?category=${cat.label.toLowerCase()}`}
                className="flex flex-col items-center gap-2 py-5 px-3 rounded-2xl transition-all hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: 'white', border: `2px solid ${cat.color}22` }}>
                <span className="text-3xl leading-none">{cat.icon}</span>
                <span className="text-xs font-bold tracking-wide" style={{ color: cat.color }}>{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#E8D5A8' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { label: 'Eventos', value: '500+', icon: '🎪' },
              { label: 'Ingressos vendidos', value: '120k+', icon: '🎟️' },
              { label: 'Artistas', value: '300+', icon: '🎸' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl mb-1">{s.icon}</p>
                <p className="text-3xl md:text-4xl font-display font-black" style={{ color: '#7A2800' }}>{s.value}</p>
                <p className="text-xs font-bold tracking-widest uppercase mt-1" style={{ color: '#8B4513', opacity: 0.6 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Em Destaque ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F0E4C4' }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-black tracking-tight" style={{ color: '#0D1B2A' }}>
                🔥 Em Destaque
              </h2>
              <p className="mt-1 font-medium" style={{ color: '#8B4513', opacity: 0.7 }}>Os eventos mais aguardados da temporada</p>
            </div>
            <Link to="/events"
              className="flex items-center gap-1 font-black hover:gap-2 transition-all text-sm tracking-widest uppercase"
              style={{ color: '#C0521F' }}>
              Ver todos <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured?.slice(0, 6).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
            {!featured && Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-3xl animate-pulse h-64" style={{ backgroundColor: 'rgba(139,69,19,0.12)' }} />
            ))}
            {featured?.length === 0 && (
              <div className="col-span-3 text-center py-20">
                <p className="text-7xl mb-4">🤠</p>
                <p className="font-bold text-lg" style={{ color: '#5C2008' }}>Nenhum evento ainda... mas a festa tá chegando!</p>
                <p className="text-sm mt-2" style={{ color: '#8B4513', opacity: 0.7 }}>Crie um evento no painel organizador!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CTA Organizador ───────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24"
        style={{ background: 'linear-gradient(135deg, #2A0D04 0%, #7A2800 50%, #C0521F 100%)' }}>
        {/* Textura */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }} />
        {/* Estrelas */}
        {[{ t:'15%',l:'10%',s:30,o:0.5 },{ t:'70%',l:'85%',s:22,o:0.4 },{ t:'40%',l:'92%',s:14,o:0.3 }].map((s,i)=>(
          <svg key={i} width={s.s} height={s.s} viewBox="0 0 24 24" fill="#F5C842"
            className="absolute pointer-events-none" style={{ top:s.t, left:s.l, opacity:s.o }}>
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
          </svg>
        ))}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-5xl mb-5">🎪</p>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white tracking-tight">
            Organiza vaquejadas ou shows?
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto leading-relaxed">
            Gestão de lotes, check-in por QR Code, relatórios em tempo real e muito mais.
          </p>
          <Link to="/register"
            className="inline-flex items-center gap-2 mt-8 font-black px-8 py-4 rounded-2xl text-sm tracking-widest uppercase transition-all hover:scale-105"
            style={{ backgroundColor: '#F5C842', color: '#2A0D04' }}>
            <Calendar size={16} /> Quero ser Organizador
          </Link>
        </div>
      </section>
    </div>
  )
}

