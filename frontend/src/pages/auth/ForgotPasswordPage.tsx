import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { Loader2, ArrowLeft } from 'lucide-react'
import { authService } from '@/services/auth.service'

const schema = z.object({ email: z.string().email('Email inválido') })
type FormData = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: (d: FormData) => authService.forgotPassword(d.email),
    onSuccess: () => toast.success('Email de recuperação enviado!'),
    onError: () => toast.error('Erro ao enviar email'),
  })

  if (isSuccess) return (
    <div className="text-center">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
      </div>
      <h2 className="text-xl font-display font-bold text-brand-navy">Email enviado!</h2>
      <p className="text-gray-500 text-sm mt-2">Verifique sua caixa de entrada e siga as instruções.</p>
      <Link to="/login" className="btn-primary mt-6 inline-block">Voltar ao Login</Link>
    </div>
  )

  return (
    <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-display font-bold text-brand-navy">Recuperar Senha</h2>
        <p className="text-gray-500 text-sm mt-1">Informe seu email cadastrado</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-brand-navy mb-1.5">Email</label>
        <input type="email" {...register('email')} className="input-field" placeholder="seu@email.com" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>
      <button type="submit" disabled={isPending} className="btn-primary w-full flex items-center justify-center gap-2">
        {isPending ? <><Loader2 size={16} className="animate-spin" /> Enviando...</> : 'Enviar Email'}
      </button>
      <Link to="/login" className="flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-brand-navy transition-colors">
        <ArrowLeft size={14} /> Voltar ao login
      </Link>
    </form>
  )
}
