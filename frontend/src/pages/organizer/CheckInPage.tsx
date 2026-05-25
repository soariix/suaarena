import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ticketsService } from '@/services/tickets.service'
import { Users, CheckCircle, Clock } from 'lucide-react'
import dayjs from 'dayjs'
import type { Ticket } from '@/types'

export default function OrgCheckInPage() {
  const { id: eventId } = useParams<{ id: string }>()
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['checkins', eventId],
    queryFn: () => ticketsService.getEventCheckIns(eventId!),
    enabled: !!eventId,
    refetchInterval: 30000,
  })

  const checkInPct = data ? (data.checked / data.total) * 100 : 0

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold text-brand-navy">Check-in</h1>
        <button onClick={() => refetch()} className="btn-outline text-sm">Atualizar</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card text-center">
          <Users size={24} className="mx-auto text-brand-navy mb-2" />
          <p className="text-2xl font-bold text-brand-navy">{data?.total ?? '—'}</p>
          <p className="text-xs text-gray-500">Total de Ingressos</p>
        </div>
        <div className="card text-center">
          <CheckCircle size={24} className="mx-auto text-green-500 mb-2" />
          <p className="text-2xl font-bold text-green-600">{data?.checked ?? '—'}</p>
          <p className="text-xs text-gray-500">Check-ins Realizados</p>
        </div>
        <div className="card text-center">
          <Clock size={24} className="mx-auto text-brand-orange mb-2" />
          <p className="text-2xl font-bold text-brand-orange">{data ? data.total - data.checked : '—'}</p>
          <p className="text-xs text-gray-500">Aguardando</p>
        </div>
      </div>

      {/* Progress */}
      <div className="card mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-semibold text-brand-navy">Taxa de Check-in</span>
          <span className="text-sm font-bold text-brand-orange">{checkInPct.toFixed(1)}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-brown to-brand-orange rounded-full transition-all" style={{ width: `${checkInPct}%` }} />
        </div>
      </div>

      {/* Recent Check-ins */}
      <div className="card">
        <h2 className="font-display font-bold text-brand-navy mb-4">Últimos Check-ins</h2>
        <div className="space-y-3">
          {data?.tickets?.filter((t) => t.checkedInAt).slice(0, 10).map((ticket: Ticket) => (
            <div key={ticket.id} className="flex items-center justify-between py-2 border-b border-gray-50">
              <div>
                <p className="font-medium text-brand-navy text-sm">{ticket.user?.name}</p>
                <p className="text-xs text-gray-400">{ticket.batch?.name}</p>
              </div>
              <p className="text-xs text-green-600 font-medium">{dayjs(ticket.checkedInAt).format('HH:mm')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
