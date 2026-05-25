import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { eventsService } from '@/services/events.service'
import { Plus, Edit, Eye, Trash2, BarChart2, QrCode } from 'lucide-react'
import dayjs from 'dayjs'
import toast from 'react-hot-toast'
import type { Event } from '@/types'

export default function OrgEventsPage() {
  const qc = useQueryClient()
  const { data: events, isLoading } = useQuery({
    queryKey: ['events', 'mine'],
    queryFn: eventsService.getMyEvents,
  })

  const { mutate: deleteEvent } = useMutation({
    mutationFn: eventsService.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['events', 'mine'] }); toast.success('Evento excluído') },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-navy">Meus Eventos</h1>
        </div>
        <Link to="/organizer/events/new" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Novo Evento
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-20 bg-gray-200 rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="card !p-0 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Evento</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Data</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Tipo</th>
                <th className="text-right text-xs font-semibold text-gray-500 px-6 py-3">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {events?.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-brand-navy text-sm">{event.title}</p>
                    <p className="text-xs text-gray-400">{event.city}, {event.state}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{dayjs(event.date).format('D/MM/YYYY')}</td>
                  <td className="px-6 py-4">
                    <span className={`badge text-xs ${event.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {event.isPublished ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`badge text-xs badge-${event.type}`}>{event.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/events/${event.id}`} className="p-1.5 rounded-lg text-gray-400 hover:text-brand-navy hover:bg-gray-100"><Eye size={15} /></Link>
                      <Link to={`/organizer/events/${event.id}/edit`} className="p-1.5 rounded-lg text-gray-400 hover:text-brand-navy hover:bg-gray-100"><Edit size={15} /></Link>
                      <Link to={`/organizer/events/${event.id}/batches`} className="p-1.5 rounded-lg text-gray-400 hover:text-brand-orange hover:bg-orange-50"><QrCode size={15} /></Link>
                      <Link to={`/organizer/events/${event.id}/checkin`} className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50"><BarChart2 size={15} /></Link>
                      <button onClick={() => { if (confirm('Excluir este evento?')) deleteEvent(event.id) }} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!events?.length && <p className="text-center text-gray-400 py-12">Nenhum evento criado ainda</p>}
        </div>
      )}
    </div>
  )
}
