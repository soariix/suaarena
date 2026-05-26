import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { Calendar, MapPin, Users, Heart, Share2, Music, ShoppingCart, AlertCircle, Check, Copy } from 'lucide-react'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import { useState, useEffect } from 'react'
import { eventsService } from '@/services/events.service'
import { useAuthStore } from '@/stores/authStore'
import BatchSelector from '@/components/tickets/BatchSelector'

dayjs.locale('pt-br')

const TYPE_LABELS: Record<string, string> = { show: 'Show', vaquejada: 'Vaquejada', festival: 'Festival' }
const TYPE_COLORS: Record<string, string> = { show: 'badge-show', vaquejada: 'badge-vaquejada', festival: 'badge-festival' }

// Tema visual por tipo de evento
const TYPE_THEME: Record<string, { gradient: string; accent: string; bg: string }> = {
  show:      { gradient: 'from-purple-900 to-purple-700',  accent: 'text-purple-400',  bg: 'bg-purple-50' },
  vaquejada: { gradient: 'from-brand-navy to-brand-brown', accent: 'text-brand-orange', bg: 'bg-brand-cream' },
  festival:  { gradient: 'from-green-900 to-emerald-700',  accent: 'text-emerald-400',  bg: 'bg-emerald-50' },
}

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const { data: event, isLoading, isError } = useQuery({
    queryKey: ['event', id],
    queryFn: () => eventsService.getById(id!),
    enabled: !!id,
    retry: false,
  })

  useEffect(() => {
    if (!isLoading && (isError || (!event && id?.startsWith('mock-')))) {
      navigate('/events', { replace: true })
    }
  }, [isLoading, isError, event, id, navigate])

  const handleShare = async () => {
    const url = window.location.href
    const title = event?.title ?? 'Evento ArenaPass'
    const text = `Confira este evento: ${title}`

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url })
      } catch {
        // usuário cancelou, não fazer nada
      }
    } else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 animate-pulse">
        <div className="h-72 bg-gray-200 rounded-3xl mb-8" />
        <div className="h-8 bg-gray-200 rounded w-1/2 mb-4" />
        <div className="h-4 bg-gray-100 rounded w-full mb-2" />
      </div>
    )
  }

  if (!event) return null

  const theme = TYPE_THEME[event.type] ?? TYPE_THEME.vaquejada

  return (
    <div className={`min-h-screen ${theme.bg}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Banner */}
        <div className={`relative h-64 md:h-96 rounded-3xl overflow-hidden bg-gradient-to-br ${theme.gradient} mb-8`}>
          {event.coverImage && (
            <img src={event.coverImage} alt={event.title} className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className={`${TYPE_COLORS[event.type]} mb-3 inline-flex`}>
              {TYPE_LABELS[event.type]}
            </span>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-white">{event.title}</h1>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors">
              <Heart size={20} />
            </button>
            <button
              onClick={handleShare}
              title={copied ? 'Link copiado!' : 'Compartilhar evento'}
              className="p-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors relative"
            >
              {copied ? <Check size={20} className="text-green-300" /> : <Share2 size={20} />}
            </button>
          </div>
          {copied && (
            <div className="absolute top-16 right-4 bg-black/70 text-white text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <Copy size={12} /> Link copiado!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Meta */}
            <div className="flex flex-wrap gap-4 text-sm">
              <div className={`flex items-center gap-2 text-brand-navy`}>
                <Calendar size={16} className={theme.accent} />
                {dayjs(event.date).format('dddd, D [de] MMMM [de] YYYY')} às {dayjs(event.date).format('HH:mm')}
              </div>
              <div className="flex items-center gap-2 text-brand-navy">
                <MapPin size={16} className={theme.accent} />
                {event.location} — {event.city}, {event.state}
              </div>
              <div className="flex items-center gap-2 text-brand-navy">
                <Users size={16} className={theme.accent} />
                Capacidade: {event.capacity.toLocaleString('pt-BR')}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-display font-bold text-brand-navy mb-3">Sobre o Evento</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{event.description}</p>
            </div>

            {/* Artists */}
            {event.artists && event.artists.length > 0 && (
              <div>
                <h2 className="text-xl font-display font-bold text-brand-navy mb-4">
                  <Music size={20} className={`inline mr-2 ${theme.accent}`} />
                  Artistas
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {event.artists.map((artist) => (
                    <Link to={`/artists/${artist.id}`} key={artist.id} className="flex items-center gap-3 p-3 rounded-2xl border border-brand-light bg-white hover:border-brand-orange transition-colors">
                      <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center overflow-hidden">
                        {artist.avatar ? <img src={artist.avatar} alt={artist.name} className="w-full h-full object-cover" /> : <Music size={16} className="text-brand-brown" />}
                      </div>
                      <span className="text-sm font-medium text-brand-navy">{artist.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right - Buy */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {isAuthenticated ? (
                <BatchSelector batches={event.batches ?? []} eventId={event.id} />
              ) : (
                <div className="card text-center">
                  <ShoppingCart size={32} className="mx-auto text-brand-orange mb-4" />
                  <h3 className="font-display font-bold text-brand-navy mb-2">Comprar Ingressos</h3>
                  <p className="text-gray-500 text-sm mb-4">Faça login para comprar ingressos</p>
                  <Link to={`/login?redirect=/events/${event.id}`} className="btn-primary block">
                    Entrar / Cadastrar
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
