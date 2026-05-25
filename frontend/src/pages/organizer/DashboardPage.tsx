import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '@/services/dashboard.service'
import { TrendingUp, Ticket, DollarSign, Calendar, Users } from 'lucide-react'

export default function OrgDashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard', 'organizer'],
    queryFn: dashboardService.getOrganizerStats,
  })

  const cards = [
    { label: 'Eventos Ativos', value: stats?.totalEvents ?? 0, icon: Calendar, color: 'bg-blue-100 text-blue-600' },
    { label: 'Ingressos Vendidos', value: stats?.totalTicketsSold ?? 0, icon: Ticket, color: 'bg-orange-100 text-brand-orange' },
    { label: 'Receita Total', value: `R$ ${(stats?.totalRevenue ?? 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, icon: DollarSign, color: 'bg-green-100 text-green-600' },
    { label: 'Taxa de Check-in', value: `${(stats?.checkInRate ?? 0).toFixed(1)}%`, icon: Users, color: 'bg-purple-100 text-purple-600' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-brand-navy">Dashboard</h1>
        <p className="text-gray-500 mt-1">Visão geral dos seus eventos</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {cards.map((card) => (
          <div key={card.label} className="card flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.color}`}>
              <card.icon size={22} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className="text-2xl font-display font-bold text-brand-navy">{isLoading ? '—' : card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Sales by event */}
      <div className="card">
        <h2 className="text-lg font-display font-bold text-brand-navy mb-6 flex items-center gap-2">
          <TrendingUp size={20} className="text-brand-orange" /> Vendas por Evento
        </h2>
        {stats?.salesByEvent?.length ? (
          <div className="space-y-4">
            {stats.salesByEvent.map((item) => (
              <div key={item.eventId} className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-brand-navy text-sm truncate">{item.eventTitle}</p>
                  <div className="h-2 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-brand-orange rounded-full"
                      style={{ width: `${Math.min(100, (item.sold / 100) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="ml-4 text-right flex-shrink-0">
                  <p className="text-sm font-bold text-brand-navy">{item.sold} ingressos</p>
                  <p className="text-xs text-green-600">R$ {item.revenue.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">Nenhum dado disponível</p>
        )}
      </div>
    </div>
  )
}
