import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Artist } from '@/types'
import EventCard from '@/components/events/EventCard'
import { Instagram, Music } from 'lucide-react'

export default function ArtistPage() {
  const { id } = useParams<{ id: string }>()
  const { data: artist, isLoading } = useQuery<Artist>({
    queryKey: ['artist', id],
    queryFn: () => api.get(`/artists/${id}`).then((r) => r.data),
    enabled: !!id,
  })

  if (isLoading) return <div className="max-w-4xl mx-auto px-4 py-12 animate-pulse"><div className="h-48 bg-gray-200 rounded-3xl" /></div>

  if (!artist) return null

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="card flex flex-col sm:flex-row gap-6 items-center mb-10">
        <div className="w-28 h-28 rounded-full overflow-hidden bg-brand-light flex-shrink-0 flex items-center justify-center">
          {artist.avatar ? <img src={artist.avatar} alt={artist.name} className="w-full h-full object-cover" /> : <Music size={40} className="text-brand-brown" />}
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-navy">{artist.name}</h1>
          {artist.genre && <p className="text-brand-orange font-medium mt-1">{artist.genre}</p>}
          {artist.bio && <p className="text-gray-500 mt-3 text-sm leading-relaxed">{artist.bio}</p>}
          <div className="flex gap-3 mt-4">
            {artist.instagram && <a href={`https://instagram.com/${artist.instagram}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-brand-navy hover:text-brand-orange transition-colors"><Instagram size={16} /> @{artist.instagram}</a>}
          </div>
        </div>
      </div>

      {artist.events && artist.events.length > 0 && (
        <div>
          <h2 className="text-2xl font-display font-bold text-brand-navy mb-6">Próximos Eventos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {artist.events.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        </div>
      )}
    </div>
  )
}
