import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import EventCard from '@/components/events/EventCard'
import { Heart } from 'lucide-react'
import type { Favorite } from '@/types'

export default function FavoritesPage() {
  const { data: favorites } = useQuery<Favorite[]>({
    queryKey: ['favorites'],
    queryFn: () => api.get('/favorites').then((r) => r.data),
  })

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold text-brand-navy mb-8">Favoritos</h1>
      {favorites?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((f) => f.event && <EventCard key={f.id} event={f.event} />)}
        </div>
      ) : (
        <div className="text-center py-20">
          <Heart size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Nenhum evento favorito ainda</p>
        </div>
      )}
    </div>
  )
}
