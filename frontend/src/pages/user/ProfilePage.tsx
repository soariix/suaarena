import { useAuthStore } from '@/stores/authStore'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'
import { Loader2, User } from 'lucide-react'

function maskPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (!d) return ''
  if (d.length <= 2) return `(${d}`
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore()

  const { register, handleSubmit } = useForm({ defaultValues: { name: user?.name, phone: user?.phone ?? '' } })

  const phoneField = register('phone')

  const { mutate, isPending } = useMutation({
    mutationFn: (data: { name: string; phone: string }) => api.patch('/users/me', data).then((r) => r.data),
    onSuccess: (data) => { updateUser(data); toast.success('Perfil atualizado!') },
    onError: () => toast.error('Erro ao atualizar perfil'),
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display font-bold text-brand-navy mb-8">Meu Perfil</h1>
      <div className="card">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center text-white text-2xl font-bold">
            {user?.name[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-brand-navy text-lg">{user?.name}</p>
            <p className="text-gray-500 text-sm">{user?.email}</p>
            <span className="badge bg-brand-light text-brand-brown text-xs mt-1">{user?.role}</span>
          </div>
        </div>
        <form onSubmit={handleSubmit((d) => mutate(d))} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Nome</label>
            <input type="text" {...register('name')} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-navy mb-1.5">Telefone</label>
            <input
              type="tel"
              {...phoneField}
              onChange={(e) => { e.target.value = maskPhone(e.target.value); phoneField.onChange(e) }}
              placeholder="(85) 99999-9999"
              className="input-field"
            />
          </div>
          <button type="submit" disabled={isPending} className="btn-primary flex items-center gap-2">
            {isPending ? <Loader2 size={16} className="animate-spin" /> : <User size={16} />}
            Salvar Alterações
          </button>
        </form>
      </div>
    </div>
  )
}
