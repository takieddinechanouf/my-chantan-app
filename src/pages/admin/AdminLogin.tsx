import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/chantan-db'
import { useTranslation } from 'react-i18next'

const field =
  'w-full rounded-lg bg-secondary px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none ring-1 ring-border transition focus:ring-2 focus:ring-primary'

export default function AdminLogin() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [already, setAlready] = useState(false)

  useEffect(() => {
    document.title = 'Admin | Neuro Solutions'
    supabase.auth.getSession().then(({ data }) => {
      setAlready(data.session?.user?.app_metadata?.role === 'admin')
      setReady(true)
    })
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data, error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (err) throw err
      if (data.user?.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut()
        setError('هذا الحساب ليس حساب مدير.')
        return
      }
      navigate('/admin', { replace: true })
    } catch {
      setError('البريد أو كلمة المرور غير صحيحة.')
    } finally {
      setLoading(false)
    }
  }

  if (ready && already) return <Navigate to="/admin" replace />

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-5 rounded-2xl border border-border bg-card p-8">
        <Logo />
        <h1 className="text-2xl font-black">{t("دخول المدير")}</h1>
        <input dir="ltr" type="email" required className={field + ' text-start'} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@email.com" aria-label={t("البريد الإلكتروني")} autoComplete="username" />
        <input dir="ltr" type="password" required className={field + ' text-start'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" aria-label={t("كلمة المرور")} autoComplete="current-password" />
        {error && <p role="alert" className="text-sm font-medium text-ember">{t(error)}</p>}
        <Button type="submit" disabled={loading} className="w-full" size="lg"><LogIn className="me-2 h-4 w-4" />{loading ? t("جارٍ الدخول...") : t("دخول")}</Button>
      </form>
    </div>
  )
}
