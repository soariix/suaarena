import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { QRCodeSVG } from 'qrcode.react'
import { CheckCircle, Download, Home, Ticket } from 'lucide-react'
import { ordersService } from '@/services/orders.service'
import dayjs from 'dayjs'

export default function OrderSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const { data: order } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => ordersService.getById(orderId!),
    enabled: !!orderId,
  })

  if (!order) return null

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={40} className="text-green-500" />
      </div>
      <h1 className="text-3xl font-display font-bold text-brand-navy mb-2">Pedido Confirmado!</h1>
      <p className="text-gray-500">Seus ingressos estão prontos na carteira</p>

      <div className="card mt-8 text-left">
        <div className="flex justify-between mb-4">
          <span className="text-sm text-gray-500">Pedido</span>
          <span className="font-mono text-sm text-brand-navy">#{order.id.slice(0, 8).toUpperCase()}</span>
        </div>
        <div className="flex justify-between mb-4">
          <span className="text-sm text-gray-500">Data</span>
          <span className="text-sm text-brand-navy">{dayjs(order.createdAt).format('D/MM/YYYY HH:mm')}</span>
        </div>
        <div className="flex justify-between mb-4">
          <span className="text-sm text-gray-500">Pagamento</span>
          <span className="text-sm font-medium text-green-600 capitalize">{order.paymentMethod === 'pix' ? '⚡ PIX' : '💳 Cartão'}</span>
        </div>
        <div className="flex justify-between border-t border-gray-100 pt-4">
          <span className="font-semibold text-brand-navy">Total</span>
          <span className="font-bold text-brand-orange text-lg">R$ {Number(order.total).toFixed(2)}</span>
        </div>

        {order.paymentMethod === 'pix' && order.pixCode && (
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl text-center">
            <p className="text-sm font-semibold text-blue-700 mb-3">QR Code PIX</p>
            <div className="flex justify-center mb-3">
              <QRCodeSVG value={order.pixCode} size={160} />
            </div>
            <p className="text-xs text-blue-600 break-all font-mono">{order.pixCode}</p>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-8 justify-center">
        <Link to="/my-tickets" className="btn-primary flex items-center gap-2">
          <Ticket size={16} /> Ver Ingressos
        </Link>
        <Link to="/" className="btn-outline flex items-center gap-2">
          <Home size={16} /> Início
        </Link>
      </div>
    </div>
  )
}
