import { Link } from 'react-router-dom'
import { Calendar, MapPin, Tag } from 'lucide-react'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import type { Event } from '@/types'
import { clsx } from 'clsx'

dayjs.locale('pt-br')

const TYPE_BADGE: Record<string, string> = {
  show: 'badge-show',
  vaquejada: 'badge-vaquejada',
  festival: 'badge-festival',
}
const TYPE_LABELS: Record<string, string> = { show: 'Show', vaquejada: 'Vaquejada', festival: 'Festival' }

interface Props {
  event: Event
  compact?: boolean
}

export default function EventCard({ event, compact }: Props) {
  return (
    <Link to={`/events/${event.id}`} className="card group flex flex-col overflow-hidden !p-0 hover:shadow-lg transition-all">
      {/* Cover */}
      <div className="relative h-44 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #5C2008 100%)' }}>
        {event.coverImage && (
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={clsx('badge', TYPE_BADGE[event.type])}>
            {TYPE_LABELS[event.type]}
          </span>
        </div>
        {event.isFeatured && (
          <div className="absolute top-3 right-3">
            <span className="badge bg-brand-orange text-white">Destaque</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-brand-navy text-base leading-tight mb-2 line-clamp-2 group-hover:text-brand-orange transition-colors">
          {event.title}
        </h3>

        <div className="space-y-1.5 text-xs text-gray-500 flex-1">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-brand-orange flex-shrink-0" />
            {dayjs(event.date).format('D MMM YYYY')} · {dayjs(event.date).format('HH:mm')}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={12} className="text-brand-orange flex-shrink-0" />
            {event.city}, {event.state}
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Tag size={12} />
            {event.lowestPrice !== undefined ? (
              <span className="font-semibold text-brand-brown">
                A partir de <strong className="text-brand-orange">R$ {event.lowestPrice.toFixed(2)}</strong>
              </span>
            ) : (
              <span>Gratuito</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
