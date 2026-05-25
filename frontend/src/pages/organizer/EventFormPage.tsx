import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { eventsService } from '@/services/events.service'
import toast from 'react-hot-toast'
import { Loader2, Save } from 'lucide-react'
import type { EventType } from '@/types'

const schema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  type: z.enum(['show', 'vaquejada', 'festival'] as [EventType, ...EventType[]]),
  date: z.string(),
  endDate: z.string().optional(),
  location: z.string().min(3),
  address: z.string().min(5),
  city: z.string().min(2),
  state: z.string().length(2),
  capacity: z.coerce.number().min(1),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
})

type FormData = z.infer<typeof schema>

export default function OrgEventFormPage() {
  const { id } = useParams<{ id?: string }>()
  const navigate = useNavigate()
  const isEditing = !!id

  const { data: event } = useQuery({
    queryKey: ['event', id],
    queryFn: () => eventsService.getById(id!),
    enabled: isEditing,
  })

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    values: event ? {
      title: event.title,
      description: event.description,
      type: event.type,
      date: event.date.slice(0, 16),
      endDate: event.endDate?.slice(0, 16),
      location: event.location,
      address: event.address,
      city: event.city,
      state: event.state,
      capacity: event.capacity,
      latitude: event.latitude,
      longitude: event.longitude,
    } : undefined,
  })

  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormData) =>
      isEditing ? eventsService.update(id!, data) : eventsService.create(data),
    onSuccess: (e) => {
      toast.success(isEditing ? 'Evento atualizado!' : 'Evento criado!')
      navigate(`/organizer/events/${e.id}/batches`)
    },
    onError: () => toast.error('Erro ao salvar evento'),
  })

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-display font-bold text-brand-navy mb-8">
        {isEditing ? 'Editar Evento' : 'Novo Evento'}
      </h1>
      <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-6">
        <div className="card space-y-4">
          <h2 className="font-display font-bold text-brand-navy">Informações Básicas</h2>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Título do Evento</label>
            <input type="text" {...register('title')} className="input-field" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Descrição</label>
            <textarea {...register('description')} rows={4} className="input-field resize-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Tipo</label>
              <select {...register('type')} className="input-field">
                <option value="show">Show</option>
                <option value="vaquejada">Vaquejada</option>
                <option value="festival">Festival</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Data e Hora</label>
              <input type="datetime-local" {...register('date')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Término (opcional)</label>
              <input type="datetime-local" {...register('endDate')} className="input-field" />
            </div>
          </div>
        </div>

        <div className="card space-y-4">
          <h2 className="font-display font-bold text-brand-navy">Local</h2>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Nome do Local</label>
            <input type="text" {...register('location')} className="input-field" placeholder="Ex: Arena XYZ" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Endereço</label>
            <input type="text" {...register('address')} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Cidade</label>
              <input type="text" {...register('city')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Estado (UF)</label>
              <input type="text" {...register('state')} maxLength={2} className="input-field uppercase" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Capacidade</label>
              <input type="number" {...register('capacity')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Latitude</label>
              <input type="number" step="any" {...register('latitude')} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-navy mb-1.5">Longitude</label>
              <input type="number" step="any" {...register('longitude')} className="input-field" />
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={isPending} className="btn-primary flex items-center gap-2">
            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {isEditing ? 'Salvar Alterações' : 'Criar Evento'}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="btn-outline">Cancelar</button>
        </div>
      </form>
    </div>
  )
}
