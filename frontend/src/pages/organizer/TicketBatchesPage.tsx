import { useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { useForm } from 'react-hook-form'
import { Plus, Trash2, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'
import type { TicketBatch } from '@/types'

export default function OrgTicketBatchesPage() {
  const { id: eventId } = useParams<{ id: string }>()
  const qc = useQueryClient()

  const { data: batches } = useQuery<TicketBatch[]>({
    queryKey: ['batches', eventId],
    queryFn: () => api.get(`/events/${eventId}/batches`).then((r) => r.data),
    enabled: !!eventId,
  })

  const { register, handleSubmit, reset } = useForm<Partial<TicketBatch>>()

  const { mutate: create } = useMutation({
    mutationFn: (data: Partial<TicketBatch>) => api.post(`/events/${eventId}/batches`, data).then((r) => r.data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['batches', eventId] }); reset(); toast.success('Lote criado!') },
  })

  const { mutate: deleteBatch } = useMutation({
    mutationFn: (batchId: string) => api.delete(`/events/${eventId}/batches/${batchId}`).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['batches', eventId] }),
  })

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-display font-bold text-brand-navy mb-8">Lotes de Ingressos</h1>

      {/* Existing batches */}
      <div className="space-y-3 mb-8">
        {batches?.map((batch, idx) => (
          <div key={batch.id} className="card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-brand-light flex items-center justify-center text-brand-brown font-bold text-sm">
                {idx + 1}
              </div>
              <div>
                <p className="font-semibold text-brand-navy">{batch.name}</p>
                <p className="text-sm text-gray-500">
                  R$ {batch.price.toFixed(2)} · {batch.sold}/{batch.quantity} vendidos
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-orange rounded-full" style={{ width: `${(batch.sold / batch.quantity) * 100}%` }} />
              </div>
              <span className={`badge text-xs ${batch.status === 'active' ? 'bg-green-100 text-green-700' : batch.status === 'sold_out' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                {batch.status}
              </span>
              <button onClick={() => deleteBatch(batch.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {!batches?.length && <p className="text-gray-400 text-center py-6">Nenhum lote criado</p>}
      </div>

      {/* Add new batch */}
      <div className="card">
        <h2 className="font-display font-bold text-brand-navy mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-brand-orange" /> Adicionar Lote
        </h2>
        <form onSubmit={handleSubmit((d) => create(d))} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Nome do Lote</label>
            <input type="text" {...register('name', { required: true })} className="input-field" placeholder="Ex: 1º Lote, Pista Premium..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Preço (R$)</label>
            <input type="number" step="0.01" {...register('price', { required: true })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Quantidade</label>
            <input type="number" {...register('quantity', { required: true })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Início das Vendas</label>
            <input type="datetime-local" {...register('startDate', { required: true })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Fim das Vendas</label>
            <input type="datetime-local" {...register('endDate', { required: true })} className="input-field" />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Plus size={16} /> Criar Lote
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
