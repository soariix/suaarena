import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { MapPin, Locate } from 'lucide-react'
import { eventsService } from '@/services/events.service'
import type { Event } from '@/types'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix default leaflet marker icons
import iconUrl from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'
const DefaultIcon = L.icon({ iconUrl, shadowUrl: iconShadow, iconAnchor: [12, 41] })
L.Marker.prototype.options.icon = DefaultIcon

export default function MapPage() {
  const [userPos, setUserPos] = useState<[number, number] | null>(null)
  const [mapCenter, setMapCenter] = useState<[number, number]>([-5.1917, -37.3442]) // Nordeste

  const { data: events } = useQuery({
    queryKey: ['events', 'nearby', userPos],
    queryFn: () =>
      userPos
        ? eventsService.getNearby(userPos[0], userPos[1], 150)
        : eventsService.getAll({ limit: 50 }).then((r) => r.data),
  })

  const locateUser = () => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const pos: [number, number] = [coords.latitude, coords.longitude]
        setUserPos(pos)
        setMapCenter(pos)
      },
      () => alert('Não foi possível obter sua localização'),
    )
  }

  const typeColors: Record<string, string> = { show: '#9333ea', vaquejada: '#d97706', festival: '#16a34a' }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-navy">Mapa de Eventos</h1>
          <p className="text-gray-500 mt-1">Encontre eventos próximos a você</p>
        </div>
        <button onClick={locateUser} className="flex items-center gap-2 btn-secondary">
          <Locate size={16} /> Me Localizar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 h-[520px] rounded-3xl overflow-hidden shadow-md">
          <MapContainer center={mapCenter} zoom={7} className="h-full w-full">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            {events?.map((event: Event) =>
              event.latitude && event.longitude ? (
                <Marker key={event.id} position={[event.latitude, event.longitude]}>
                  <Popup>
                    <div className="min-w-[180px]">
                      <strong className="block text-brand-navy">{event.title}</strong>
                      <span className="text-xs text-gray-500">{event.city}, {event.state}</span>
                      <Link to={`/events/${event.id}`} className="block mt-2 text-xs text-brand-orange font-semibold hover:underline">
                        Ver detalhes →
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              ) : null,
            )}
          </MapContainer>
        </div>

        {/* Sidebar list */}
        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          <h3 className="font-semibold text-brand-navy text-sm px-1">
            {events?.length ?? 0} evento(s) encontrado(s)
          </h3>
          {events?.map((event: Event) => (
            <Link to={`/events/${event.id}`} key={event.id} className="card flex gap-3 p-4 hover:border-brand-orange transition-colors">
              <div className="w-2 rounded-full flex-shrink-0" style={{ backgroundColor: typeColors[event.type] }} />
              <div className="min-w-0">
                <p className="font-semibold text-brand-navy text-sm truncate">{event.title}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                  <MapPin size={11} /> {event.city}, {event.state}
                </p>
                {event.lowestPrice !== undefined && (
                  <p className="text-xs font-semibold text-brand-orange mt-1">
                    A partir de R$ {event.lowestPrice.toFixed(2)}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
