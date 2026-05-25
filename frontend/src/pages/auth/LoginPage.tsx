import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { Loader2, User, Briefcase } from 'lucide-react'
import { authService } from '@/services/auth.service'
import { useAuthStore } from '@/stores/authStore'

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type FormData = z.infer<typeof schema>

export default function LoginPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const redirect = params.get('redirect') || '/'
  const { setAuth } = useAuthStore()
  const [mode, setMode] = useState<'user' | 'staff'>('user')

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const { mutate, isPending } = useMutation({
    mutationFn: ({ email, password }: FormData) => authService.login(email, password),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken, data.refreshToken)
      toast.success(`Bem-vindo, ${data.user.name.split(' ')[0]}!`)
      // Colaboradores são redirecionados ao painel correto
      if (mode === 'staff') {
        const role = data.user.role
        if (role === 'organizer' || role === 'admin') navigate('/organizer', { replace: true })
        else if (role === 'gatekeeper') navigate('/gatekeeper/scan', { replace: true })
        else navigate(redirect, { replace: true })
      } else {
        navigate(redirect, { replace: true })
      }
    },
    onError: () => toast.error('Email ou senha inválidos'),
  })

  return (
    <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-4">
      {/* Título */}
      <div className="text-center mb-2">
        <h2 className="text-2xl font-display font-bold" style={{ color: '#0D1B2A' }}>Entrar</h2>
        <p className="text-gray-500 text-sm mt-1">Acesse sua conta SuaArena</p>
      </div>

      {/* Toggle Usuário / Colaborador */}
      <div className="flex rounded-2xl overflow-hidden border"
        style={{ borderColor: '#E8D5A8' }}>
        <button
          type="button"
          onClick={() => setMode('user')}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold tracking-wide transition-all"
          style={mode === 'user'
            ? { backgroundColor: '#8B4513', color: 'white' }
            : { backgroundColor: 'white', color: '#8B4513' }}
        >
          <User size={15} /> Usuário
        </button>
        <button
          type="button"
          onClick={() => setMode('staff')}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold tracking-wide transition-all"
          style={mode === 'staff'
            ? { backgroundColor: '#8B4513', color: 'white' }
            : { backgroundColor: 'white', color: '#8B4513' }}
        >
          <Briefcase size={15} /> Colaborador
        </button>
      </div>

      {/* Dica de colaborador */}
      {mode === 'staff' && (
        <div className="rounded-xl px-4 py-3 text-xs leading-relaxed"
          style={{ backgroundColor: 'rgba(139,69,19,0.08)', color: '#5C2008', border: '1px solid rgba(139,69,19,0.2)' }}>
          Acesso para <strong>organizadores</strong> e <strong>porteiros</strong>. Credenciais fornecidas pelo administrador da plataforma.
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-1.5" style={{ color: '#0D1B2A' }}>Email</label>
        <input type="email" {...register('email')} className="input-field" placeholder="seu@email.com" />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <div className="flex justify-between mb-1.5">
          <label className="text-sm font-medium" style={{ color: '#0D1B2A' }}>Senha</label>
          <Link to="/forgot-password" className="text-xs hover:underline" style={{ color: '#C0521F' }}>Esqueci a senha</Link>
        </div>
        <input type="password" {...register('password')} className="input-field" placeholder="••••••••" />
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
      </div>

      <button type="submit" disabled={isPending} className="btn-primary w-full flex items-center justify-center gap-2">
        {isPending ? <><Loader2 size={16} className="animate-spin" /> Entrando...</> : 'Entrar'}
      </button>

      {mode === 'user' && (
        <p className="text-center text-sm text-gray-500">
          Não tem conta?{' '}
          <Link to="/register" className="font-semibold hover:underline" style={{ color: '#C0521F' }}>Cadastre-se</Link>
        </p>
      )}
    </form>
  )
}

