import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, SlidersHorizontal, MapPin, X } from 'lucide-react'
import { eventsService } from '@/services/events.service'
import EventCard from '@/components/events/EventCard'
import type { EventType, EventFilters } from '@/types'

const EVENT_TYPES: { value: EventType | ''; label: string }[] = [
  { value: '', label: 'Todos' },
  { value: 'show', label: 'Shows' },
  { value: 'vaquejada', label: 'Vaquejadas' },
  { value: 'festival', label: 'Festivais' },
]

export default function EventsPage() {
  const [filters, setFilters] = useState<EventFilters>({ page: 1, limit: 12 })
  const [search, setSearch] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['events', filters],
    queryFn: () => eventsService.getAll(filters),
  })

  const applySearch = () => {
    setFilters((f) => ({ ...f, search, page: 1 }))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-brand-navy">Eventos</h1>
        <p className="text-gray-500 mt-1">Descubra shows, vaquejadas e festivais</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && applySearch()}
            placeholder="Buscar eventos, artistas, cidades..."
            className="input-field pl-11"
          />
          {search && (
            <button onClick={() => { setSearch(''); setFilters((f) => ({ ...f, search: undefined })) }} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
        </div>
        <button onClick={applySearch} className="btn-primary">Buscar</button>
        <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 btn-outline ${showFilters ? 'bg-brand-navy text-white' : ''}`}>
          <SlidersHorizontal size={16} /> Filtros
        </button>
      </div>

      {/* Type Filter Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {EVENT_TYPES.map((t) => (
          <button
            key={t.value}
            onClick={() => setFilters((f) => ({ ...f, type: t.value as EventType || undefined, page: 1 }))}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filters.type === t.value || (!filters.type && !t.value)
                ? 'bg-brand-navy text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-navy'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Extended Filters Panel */}
      {showFilters && (
        <div className="card mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Cidade</label>
            <input type="text" placeholder="Ex: Fortaleza" className="input-field" onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Data de Início</label>
            <input type="date" className="input-field" onChange={(e) => setFilters((f) => ({ ...f, dateFrom: e.target.value }))} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Preço Máximo</label>
            <input type="number" placeholder="R$ 0,00" className="input-field" onChange={(e) => setFilters((f) => ({ ...f, priceMax: Number(e.target.value) }))} />
          </div>
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 9 }).map((_, i) => <div key={i} className="card animate-pulse h-64 bg-gray-100" />)}
        </div>
      ) : data?.data?.length ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.data.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setFilters((f) => ({ ...f, page }))}
                  className={`w-10 h-10 rounded-xl text-sm font-medium transition-colors ${filters.page === page ? 'bg-brand-navy text-white' : 'bg-white border border-gray-200 hover:border-brand-navy text-brand-navy'}`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-20">
          <MapPin size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-500">Nenhum evento encontrado</h3>
          <p className="text-gray-400 text-sm mt-1">Tente ajustar os filtros</p>
        </div>
      )}
    </div>
  )
}
