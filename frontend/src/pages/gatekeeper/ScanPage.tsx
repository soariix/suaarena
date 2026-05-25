import { useState, useEffect, useRef } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import { useMutation } from '@tanstack/react-query'
import { ticketsService } from '@/services/tickets.service'
import { CheckCircle, XCircle, ScanLine } from 'lucide-react'

interface ScanResult {
  valid: boolean
  message: string
  ticketId?: string
  userName?: string
  batchName?: string
}

export default function GateScanPage() {
  const [eventId] = useState<string>(() => new URLSearchParams(location.search).get('event') ?? '')
  const [result, setResult] = useState<ScanResult | null>(null)
  const scannerRef = useRef<Html5QrcodeScanner | null>(null)

  const { mutate: checkIn } = useMutation({
    mutationFn: (qrCode: string) => ticketsService.checkIn(qrCode, eventId),
    onSuccess: (ticket) => {
      setResult({ valid: true, message: 'Acesso liberado!', ticketId: ticket.id, userName: ticket.user?.name, batchName: ticket.batch?.name })
      setTimeout(() => setResult(null), 4000)
    },
    onError: (err: any) => {
      setResult({ valid: false, message: err?.response?.data?.message ?? 'Ingresso inválido ou já utilizado' })
      setTimeout(() => setResult(null), 4000)
    },
  })

  useEffect(() => {
    const scanner = new Html5QrcodeScanner('qr-reader', { fps: 10, qrbox: 250 }, false)
    scannerRef.current = scanner
    scanner.render(
      (decodedText) => {
        if (!result) checkIn(decodedText)
      },
      () => {},
    )
    return () => { scanner.clear().catch(() => {}) }
  }, [])

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Result overlay */}
      {result && (
        <div className={`card flex items-center gap-4 border-2 ${result.valid ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'}`}>
          {result.valid ? (
            <CheckCircle size={36} className="text-green-500 flex-shrink-0" />
          ) : (
            <XCircle size={36} className="text-red-500 flex-shrink-0" />
          )}
          <div>
            <p className={`font-bold text-lg ${result.valid ? 'text-green-700' : 'text-red-700'}`}>{result.message}</p>
            {result.valid && (
              <>
                <p className="text-sm text-green-600">{result.userName}</p>
                <p className="text-xs text-green-500">{result.batchName}</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Scanner */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <ScanLine size={20} className="text-brand-orange" />
          <h2 className="font-display font-bold text-brand-navy">Escanear QR Code</h2>
        </div>
        <div id="qr-reader" className="overflow-hidden rounded-2xl" />
      </div>

      {/* Manual entry fallback */}
      <div className="card">
        <p className="text-sm text-gray-500 mb-3">Ou insira o código manualmente</p>
        <form onSubmit={(e) => { e.preventDefault(); const v = (e.currentTarget.elements.namedItem('code') as HTMLInputElement).value; if (v) checkIn(v) }} className="flex gap-2">
          <input name="code" type="text" placeholder="Código do ingresso" className="input-field flex-1" />
          <button type="submit" className="btn-primary">Validar</button>
        </form>
      </div>
    </div>
  )
}
