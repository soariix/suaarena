import { Link } from 'react-router-dom'
import { Ticket, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-brand-orange flex items-center justify-center">
                <Ticket size={16} className="text-white" />
              </div>
              <span className="text-xl font-display font-bold text-white">
                Sua<span className="text-brand-orange">Arena</span>
              </span>
            </div>
            <p className="text-sm text-white/60 max-w-xs">
              A plataforma de ingressos para shows, vaquejadas e festivais. Raízes nordestinas com toque moderno.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"><Twitter size={18} /></a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/events" className="hover:text-brand-orange transition-colors">Eventos</Link></li>
              <li><Link to="/map" className="hover:text-brand-orange transition-colors">Mapa de Eventos</Link></li>
              <li><Link to="/my-tickets" className="hover:text-brand-orange transition-colors">Meus Ingressos</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-orange transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Privacidade</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-xs text-white/40 flex flex-col md:flex-row justify-between gap-2">
          <span>© 2025 SuaArena. Todos os direitos reservados.</span>
          <span>Pagamentos seguros via PIX e Cartão</span>
        </div>
      </div>
    </footer>
  )
}
