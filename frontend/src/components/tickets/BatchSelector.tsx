import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { ShoppingCart, TrendingUp, AlertCircle, Plus, Minus } from 'lucide-react'
import dayjs from 'dayjs'
import toast from 'react-hot-toast'
import type { TicketBatch, PaymentMethod } from '@/types'
import { ordersService } from '@/services/orders.service'

interface Props {
  batches: TicketBatch[]
  eventId: string
}

export default function BatchSelector({ batches, eventId }: Props) {
  const navigate = useNavigate()
  const [selectedBatch, setSelectedBatch] = useState<TicketBatch | null>(batches[0] ?? null)
  const [quantity, setQuantity] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')

  const activeBatches = batches.filter((b) => b.status === 'active' || b.status === 'upcoming')

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      ordersService.create({ eventId, batchId: selectedBatch!.id, quantity, paymentMethod }),
    onSuccess: (order) => {
      navigate(`/order/success/${order.id}`)
    },
    onError: () => toast.error('Erro ao processar pedido'),
  })

  if (!activeBatches.length) {
    return (
      <div className="card text-center">
        <AlertCircle size={32} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-500 font-medium">Ingressos esgotados</p>
        <p className="text-xs text-gray-400 mt-1">Não há lotes disponíveis no momento</p>
      </div>
    )
  }

  const remaining = selectedBatch ? selectedBatch.quantity - selectedBatch.sold : 0
  const total = selectedBatch ? Number(selectedBatch.price) * quantity : 0

  return (
    <div className="card space-y-4">
      <h3 className="font-display font-bold text-brand-navy text-lg">Comprar Ingresso</h3>

      {/* Batch List */}
      <div className="space-y-2">
        {activeBatches.map((batch) => {
          const avail = batch.quantity - batch.sold
          const pct = (batch.sold / batch.quantity) * 100
          const isActive = batch.status === 'active'
          return (
            <button
              key={batch.id}
              onClick={() => isActive && setSelectedBatch(batch)}
              disabled={!isActive || avail === 0}
              className={`w-full text-left p-3 rounded-2xl border-2 transition-all ${
                selectedBatch?.id === batch.id
                  ? 'border-brand-orange bg-orange-50'
                  : 'border-gray-200 hover:border-brand-brown'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-brand-navy text-sm">{batch.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {isActive ? `${avail} disponíveis` : `Começa em ${dayjs(batch.startDate).format('DD/MM')}`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-orange">R$ {Number(batch.price).toFixed(2)}</p>
                  {pct > 70 && isActive && (
                    <p className="text-xs text-red-500 flex items-center gap-0.5 justify-end">
                      <TrendingUp size={10} /> Quase esgotando
                    </p>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {selectedBatch && selectedBatch.status === 'active' && (
        <>
          {/* Quantity */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-brand-navy">Quantidade</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center hover:border-brand-orange transition-colors">
                <Minus size={14} />
              </button>
              <span className="font-bold text-brand-navy w-4 text-center">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(remaining, quantity + 1))} className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center hover:border-brand-orange transition-colors">
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p className="text-sm font-medium text-brand-navy mb-2">Forma de Pagamento</p>
            <div className="grid grid-cols-2 gap-2">
              {(['pix', 'credit_card'] as PaymentMethod[]).map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2 px-3 rounded-xl border-2 text-xs font-semibold transition-all ${
                    paymentMethod === method ? 'border-brand-orange bg-orange-50 text-brand-orange' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {method === 'pix' ? '⚡ PIX' : '💳 Cartão'}
                </button>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between py-3 border-t border-gray-100">
            <span className="font-semibold text-brand-navy">Total</span>
            <span className="text-xl font-bold text-brand-orange">R$ {total.toFixed(2)}</span>
          </div>

          <button onClick={() => mutate()} disabled={isPending} className="btn-primary w-full flex items-center justify-center gap-2">
            <ShoppingCart size={18} />
            {isPending ? 'Processando...' : 'Comprar Agora'}
          </button>
        </>
      )}
    </div>
  )
}
