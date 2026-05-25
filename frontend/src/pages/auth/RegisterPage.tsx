import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { Loader2, Ticket, Megaphone } from 'lucide-react'
import { authService } from '@/services/auth.service'
import { useAuthStore } from '@/stores/authStore'

const schema = z.object({
  name: z.string().min(3, 'Nome muito curto'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  cpf: z.string().length(11, 'CPF deve ter 11 dígitos').optional().or(z.literal('')),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
})

type FormData = z.infer<typeof schema>

export default function RegisterPage() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const [role, setRole] = useState<'user' | 'organizer'>('user')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const { mutate, isPending } = useMutation({
    mutationFn: (d: FormData) =>
      authService.register({ name: d.name, email: d.email, phone: d.phone, cpf: d.cpf || undefined, password: d.password, role }),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken)
      toast.success('Conta criada! Bem-vindo à festa! 🤠')
      navigate(role === 'organizer' ? '/organizer' : '/')
    },
    onError: (err: any) => toast.error(err?.response?.data?.message || 'Erro ao criar conta'),
  })

  return (
    <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-4">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-display font-bold" style={{ color: '#0D1B2A' }}>Criar Conta</h2>
        <p className="text-gray-500 text-sm mt-1">Junte-se à SuaArena</p>
      </div>

      {/* Toggle Participante / Organizador */}
      <div className="flex rounded-2xl overflow-hidden border" style={{ borderColor: '#E8D5A8' }}>
        <button type="button" onClick={() => setRole('user')}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold tracking-wide transition-all"
          style={role === 'user'
            ? { backgroundColor: '#C0521F', color: 'white' }
            : { backgroundColor: 'white', color: '#C0521F' }}>
          <Ticket size={15} /> Participante
        </button>
        <button type="button" onClick={() => setRole('organizer')}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold tracking-wide transition-all"
          style={role === 'organizer'
            ? { backgroundColor: '#C0521F', color: 'white' }
            : { backgroundColor: 'white', color: '#C0521F' }}>
          <Megaphone size={15} /> Organizador
        </button>
      </div>

      {/* Dica organizador */}
      {role === 'organizer' && (
        <div className="rounded-xl px-4 py-3 text-xs leading-relaxed"
          style={{ backgroundColor: 'rgba(192,82,31,0.08)', color: '#5C2008', border: '1px solid rgba(192,82,31,0.2)' }}>
          Crie e gerencie eventos, controle lotes, faça check-in e veja relatórios em tempo real no seu painel.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>Nome completo</label>
          <input type="text" {...register('name')} className="input-field" placeholder="João Silva" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>Email</label>
          <input type="email" {...register('email')} className="input-field" placeholder="seu@email.com" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>Telefone</label>
          <input type="tel" {...register('phone')} className="input-field" placeholder="(85) 99999-9999" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>CPF</label>
          <input type="text" {...register('cpf')} className="input-field" placeholder="00000000000" maxLength={11} />
          {errors.cpf && <p className="text-red-500 text-xs mt-1">{errors.cpf.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>Senha</label>
          <input type="password" {...register('password')} className="input-field" placeholder="••••••••" />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>Confirmar senha</label>
          <input type="password" {...register('confirmPassword')} className="input-field" placeholder="••••••••" />
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>
      </div>

      <button type="submit" disabled={isPending} className="btn-primary w-full flex items-center justify-center gap-2">
        {isPending
          ? <><Loader2 size={16} className="animate-spin" /> Criando conta...</>
          : role === 'organizer' ? '🎪 Criar conta de Organizador' : '🎟️ Criar minha conta'}
      </button>

      <p className="text-center text-sm text-gray-500">
        Já tem conta?{' '}
        <Link to="/login" className="font-semibold hover:underline" style={{ color: '#C0521F' }}>Entrar</Link>
      </p>
    </form>
  )
}

