import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Bell, CheckCheck } from 'lucide-react'
import dayjs from 'dayjs'
import type { Notification } from '@/types'

export default function NotificationsPage() {
  const qc = useQueryClient()
  const { data } = useQuery<Notification[]>({
    queryKey: ['notifications'],
    queryFn: () => api.get('/notifications').then((r) => r.data),
  })

  const { mutate: markAll } = useMutation({
    mutationFn: () => api.patch('/notifications/read-all').then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notifications'] }),
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold text-brand-navy">Notificações</h1>
        {data?.some((n) => !n.isRead) && (
          <button onClick={() => markAll()} className="text-sm text-brand-orange font-semibold hover:underline flex items-center gap-1">
            <CheckCheck size={16} /> Marcar todas como lidas
          </button>
        )}
      </div>

      {data?.length ? (
        <div className="space-y-3">
          {data.map((n) => (
            <div key={n.id} className={`card flex gap-3 items-start ${!n.isRead ? 'border-l-4 border-brand-orange' : ''}`}>
              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${!n.isRead ? 'bg-brand-orange' : 'bg-transparent'}`} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-brand-navy text-sm">{n.title}</p>
                <p className="text-gray-500 text-sm mt-0.5">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{dayjs(n.createdAt).fromNow()}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Bell size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Nenhuma notificação</p>
        </div>
      )}
    </div>
  )
}
