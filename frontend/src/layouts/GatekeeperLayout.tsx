import { Outlet } from 'react-router-dom'
import { ScanLine } from 'lucide-react'

export default function GatekeeperLayout() {
  return (
    <div className="min-h-screen bg-brand-navy flex flex-col">
      <header className="p-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center">
          <ScanLine size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-white font-bold">SuaArena Portaria</h1>
          <p className="text-white/50 text-xs">Leitura de ingressos</p>
        </div>
      </header>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  )
}
