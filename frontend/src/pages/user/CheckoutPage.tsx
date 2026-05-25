import { useParams, Navigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { eventsService } from '@/services/events.service'
import BatchSelector from '@/components/tickets/BatchSelector'

export default function CheckoutPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const { data: event } = useQuery({
    queryKey: ['event', eventId],
    queryFn: () => eventsService.getById(eventId!),
    enabled: !!eventId,
  })
  if (!event) return null
  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-2xl font-display font-bold text-brand-navy mb-6">Checkout</h1>
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-brand-navy">{event.title}</h2>
        <p className="text-sm text-gray-500">{event.city}, {event.state}</p>
      </div>
      <BatchSelector batches={event.batches ?? []} eventId={event.id} />
    </div>
  )
}
