import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { QRCodeSVG } from 'qrcode.react'
import { ticketsService } from '@/services/tickets.service'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import { Ticket, Download, ArrowRightLeft, X, Send } from 'lucide-react'
import { useState } from 'react'
import type { Ticket as TicketType } from '@/types'

dayjs.locale('pt-br')

export default function MyTicketsPage() {
  const { data: tickets, isLoading } = useQuery({
    queryKey: ['tickets', 'mine'],
    queryFn: ticketsService.getMyTickets,
  })

  if (isLoading) return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="grid gap-4">
        {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-32 bg-gray-200 rounded-3xl animate-pulse" />)}
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-brand-navy">Meus Ingressos</h1>
        <p className="text-gray-500 mt-1">{tickets?.length ?? 0} ingresso(s)</p>
      </div>

      {tickets?.length === 0 && (
        <div className="text-center py-20">
          <Ticket size={48} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-lg font-semibold text-gray-500">Nenhum ingresso ainda</h2>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tickets?.map((ticket) => <TicketItem key={ticket.id} ticket={ticket} />)}
      </div>
    </div>
  )
}

function TicketItem({ ticket }: { ticket: TicketType }) {
  const queryClient = useQueryClient()
  const [showTransfer, setShowTransfer] = useState(false)
  const [recipientEmail, setRecipientEmail] = useState('')
  const [transferError, setTransferError] = useState('')
  const [transferDone, setTransferDone] = useState(false)

  const transferMutation = useMutation({
    mutationFn: () => ticketsService.transfer(ticket.id, recipientEmail),
    onSuccess: () => {
      setTransferDone(true)
      queryClient.invalidateQueries({ queryKey: ['tickets', 'mine'] })
      setTimeout(() => {
        setShowTransfer(false)
        setTransferDone(false)
        setRecipientEmail('')
      }, 2000)
    },
    onError: (err: any) => {
      setTransferError(err?.response?.data?.message ?? 'Erro ao transferir ingresso')
    },
  })

  const statusColor: Record<string, string> = {
    active: 'text-green-600 bg-green-100',
    used: 'text-gray-500 bg-gray-100',
    transferred: 'text-blue-600 bg-blue-100',
    cancelled: 'text-red-600 bg-red-100',
  }
  const statusLabel: Record<string, string> = { active: 'Ativo', used: 'Utilizado', transferred: 'Transferido', cancelled: 'Cancelado' }

  return (
    <div className="ticket-card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="font-display font-bold text-lg leading-tight">{ticket.event?.title}</p>
          <p className="text-white/70 text-sm mt-0.5">
            {ticket.event?.date ? dayjs(ticket.event.date).format('D MMM YYYY · HH:mm') : ''}
          </p>
          <p className="text-white/60 text-xs mt-1">{ticket.event?.location}</p>
        </div>
        <span className={`badge text-xs ${statusColor[ticket.status]}`}>{statusLabel[ticket.status]}</span>
      </div>

      <div className="border-t border-white/20 border-dashed my-4" />

      <div className="flex justify-between items-center">
        <div>
          <p className="text-white/60 text-xs">Lote</p>
          <p className="font-semibold text-sm">{ticket.batch?.name}</p>
        </div>
        {ticket.status === 'active' && (
          <div className="bg-white p-2 rounded-xl">
            <QRCodeSVG value={ticket.qrCode} size={72} />
          </div>
        )}
      </div>

      {/* Botão Transferir */}
      {ticket.status === 'active' && !showTransfer && (
        <button
          onClick={() => { setShowTransfer(true); setTransferError('') }}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-medium transition-colors"
        >
          <ArrowRightLeft size={14} /> Transferir Ingresso
        </button>
      )}

      {/* Modal inline de transferência */}
      {showTransfer && (
        <div className="mt-4 bg-white/10 rounded-2xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-white text-sm font-semibold">Transferir para:</p>
            <button onClick={() => { setShowTransfer(false); setTransferError('') }} className="text-white/60 hover:text-white">
              <X size={16} />
            </button>
          </div>
          {transferDone ? (
            <p className="text-green-300 text-sm text-center py-2">✓ Ingresso transferido com sucesso!</p>
          ) : (
            <>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => { setRecipientEmail(e.target.value); setTransferError('') }}
                placeholder="E-mail do destinatário"
                className="w-full px-3 py-2 rounded-xl bg-white/20 text-white placeholder-white/50 text-sm outline-none focus:ring-2 focus:ring-white/40"
              />
              {transferError && <p className="text-red-300 text-xs">{transferError}</p>}
              <button
                onClick={() => transferMutation.mutate()}
                disabled={!recipientEmail || transferMutation.isPending}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-brand-orange hover:bg-orange-500 text-white text-sm font-semibold transition-colors disabled:opacity-50"
              >
                <Send size={14} />
                {transferMutation.isPending ? 'Transferindo...' : 'Confirmar Transferência'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
