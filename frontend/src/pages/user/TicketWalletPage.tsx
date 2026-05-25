import { useQuery } from '@tanstack/react-query'
import { QRCodeSVG } from 'qrcode.react'
import { ticketsService } from '@/services/tickets.service'
import { useState } from 'react'
import { WifiOff, Ticket } from 'lucide-react'
import dayjs from 'dayjs'
import type { Ticket as TicketType } from '@/types'

export default function TicketWalletPage() {
  const [selected, setSelected] = useState<TicketType | null>(null)
  const { data: tickets } = useQuery({
    queryKey: ['tickets', 'mine'],
    queryFn: ticketsService.getMyTickets,
  })

  const active = tickets?.filter((t) => t.status === 'active') ?? []

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-3xl font-display font-bold text-brand-navy">Carteira</h1>
          <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            <WifiOff size={12} /> Funciona offline
          </span>
        </div>
        <p className="text-gray-500">Seus ingressos ativos com QR Code</p>
      </div>

      {active.length === 0 ? (
        <div className="text-center py-20">
          <Ticket size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Nenhum ingresso ativo</p>
        </div>
      ) : (
        <div className="space-y-4">
          {active.map((ticket) => (
            <button
              key={ticket.id}
              onClick={() => setSelected(selected?.id === ticket.id ? null : ticket)}
              className="w-full ticket-card text-left"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-display font-bold text-lg">{ticket.event?.title}</p>
                  <p className="text-white/70 text-sm mt-0.5">
                    {ticket.event?.date ? dayjs(ticket.event.date).format('D MMM YYYY · HH:mm') : ''}
                  </p>
                  <p className="text-white/60 text-xs mt-1">{ticket.batch?.name}</p>
                </div>
                <span className="text-white/40 text-xs">Toque para QR</span>
              </div>

              {selected?.id === ticket.id && (
                <div className="mt-4 flex justify-center">
                  <div className="bg-white p-4 rounded-2xl">
                    <QRCodeSVG value={ticket.qrCode} size={200} />
                    <p className="text-center text-xs text-gray-500 mt-2 font-mono">{ticket.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
