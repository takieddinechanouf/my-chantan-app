import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CalendarCheck, Download, Inbox, LogOut, RefreshCw, Search, Trash2 } from 'lucide-react'
import Logo from '@/components/Logo'
import ThemeToggle from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'
import { supabase } from '@/lib/chantan-db'
import { useTranslation } from 'react-i18next'

type Kind = 'bookings' | 'contact_messages'
interface Row {
  id: string; name: string; email: string; status: string; created_at: string; message: string | null
  company?: string | null; service?: string | null; meeting_date?: string; meeting_slot?: string
  phone?: string | null; topic?: string | null
}
const STATUS: Record<string, string> = { new: 'جديد', confirmed: 'مؤكَّد', done: 'منتهٍ', cancelled: 'ملغى' }
const TONE: Record<string, string> = { new: 'bg-lime/15 text-lime', confirmed: 'bg-azure/15 text-azure', done: 'bg-neon/15 text-neon', cancelled: 'bg-ember/15 text-ember' }

const csvCell = (v: unknown) => {
  let s = v == null ? '' : String(v)
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s
  return '"' + s.replace(/"/g, '""') + '"'
}

export default function AdminDashboard() {
  const { t } = useTranslation()
  const [auth, setAuth] = useState<'loading' | 'out' | 'denied' | 'ok'>('loading')
  const [kind, setKind] = useState<Kind>('bookings')
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(false)
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState<string | null>(null)
  const [toDelete, setToDelete] = useState<Row | null>(null)
  const [counts, setCounts] = useState({ bookings: 0, contact_messages: 0 })

  useEffect(() => {
    document.title = 'Admin | Neuro Solutions'
    const apply = (s: { user?: { app_metadata?: Record<string, unknown> } } | null) =>
      setAuth(!s?.user ? 'out' : s.user.app_metadata?.role === 'admin' ? 'ok' : 'denied')
    supabase.auth.getSession().then(({ data }) => apply(data.session))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => apply(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase.from(kind).select('*').order('created_at', { ascending: false }).limit(500)
    if (error) toast.error(t("تعذّر تحميل البيانات"))
    setRows((data as Row[]) || [])
    const [b, m] = await Promise.all([
      supabase.from('bookings').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    ])
    setCounts({ bookings: b.count || 0, contact_messages: m.count || 0 })
    setLoading(false)
  }, [kind])

  useEffect(() => { if (auth === 'ok') void load() }, [auth, load])

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase()
    return rows.filter((r) => (filter === 'all' || r.status === filter) &&
      (!s || [r.name, r.email, r.company, r.service, r.message, r.topic, r.phone].some((v) => (v || '').toLowerCase().includes(s))))
  }, [rows, q, filter])

  const setStatus = async (r: Row, status: string) => {
    const { error } = await supabase.from(kind).update({ status }).eq('id', r.id)
    if (error) return toast.error(t("تعذّر تحديث الحالة"))
    setRows((p) => p.map((x) => (x.id === r.id ? { ...x, status } : x)))
    void load()
  }

  const remove = async () => {
    if (!toDelete) return
    const { error } = await supabase.from(kind).delete().eq('id', toDelete.id)
    if (error) toast.error(t("تعذّر الحذف"))
    else { setRows((p) => p.filter((x) => x.id !== toDelete.id)); toast.success(t("تم الحذف")) }
    setToDelete(null)
  }

  const signOut = () => { void supabase.auth.signOut() }

  const exportCsv = () => {
    if (shown.length === 0) return toast.error(t("لا توجد بيانات للتصدير"))
    const cols: [string, (r: Row) => unknown][] = kind === 'bookings'
      ? [['Name', (r) => r.name], ['Email', (r) => r.email], ['Company', (r) => r.company], ['Service', (r) => r.service], ['Meeting date', (r) => r.meeting_date], ['Time slot', (r) => r.meeting_slot], ['Message', (r) => r.message], ['Status', (r) => r.status], ['Created at', (r) => r.created_at]]
      : [['Name', (r) => r.name], ['Email', (r) => r.email], ['Phone', (r) => r.phone], ['Topic', (r) => r.topic], ['Message', (r) => r.message], ['Status', (r) => r.status], ['Created at', (r) => r.created_at]]
    const lines = [cols.map(([h]) => csvCell(h)).join(','), ...shown.map((r) => cols.map(([, f]) => csvCell(f(r))).join(','))]
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = kind + '-' + new Date().toISOString().slice(0, 10) + '.csv'
    a.click()
    URL.revokeObjectURL(url)
    toast.success(t("تم تصدير الملف"))
  }

  if (auth === 'loading') return <div className="flex min-h-screen items-center justify-center text-muted-foreground">...</div>
  if (auth === 'out') return <Navigate to="/admin/login" replace />
  if (auth === 'denied') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
        <p className="text-lg font-bold">{t("هذا الحساب لا يملك صلاحية المدير.")}</p>
        <Button onClick={signOut} variant="outline">{t("تسجيل الخروج")}</Button>
      </div>
    )
  }

  const tabs: { id: Kind; label: string; icon: React.ReactNode }[] = [
    { id: 'bookings', label: 'طلبات الحجز', icon: <CalendarCheck className="h-4 w-4" /> },
    { id: 'contact_messages', label: 'رسائل التواصل', icon: <Inbox className="h-4 w-4" /> },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-4">
            <Logo compact />
            <span className="hidden border-s border-border ps-4 font-display text-sm font-bold text-muted-foreground sm:inline">{t("لوحة الإدارة")}</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" onClick={signOut}><LogOut className="me-2 h-4 w-4" />{t("خروج")}</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tb) => (
            <button key={tb.id} onClick={() => { setKind(tb.id); setOpen(null); setFilter('all') }}
              className={'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold ring-1 transition-colors ' + (kind === tb.id ? 'bg-primary text-primary-foreground ring-primary' : 'bg-secondary ring-border hover:text-primary')}>
              {tb.icon}{t(tb.label)}
              {counts[tb.id] > 0 && <span className="rounded-full bg-ember px-2 text-xs text-destructive-foreground">{counts[tb.id]}</span>}
            </button>
          ))}
          <Button variant="outline" className="ms-auto" onClick={exportCsv}><Download className="me-2 h-4 w-4" />{t("تصدير Excel / CSV")}</Button>
          <Button variant="outline" size="icon" onClick={() => void load()} aria-label={t("تحديث")}><RefreshCw className={'h-4 w-4 ' + (loading ? 'animate-spin' : '')} /></Button>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <div className="relative min-w-[14rem] flex-1">
            <Search className="pointer-events-none absolute start-3 top-3 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("ابحث بالاسم أو البريد أو النص...")} aria-label={t("بحث")}
              className="w-full rounded-lg bg-secondary py-2.5 pe-3 ps-10 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label={t("الحالة")} className="rounded-lg bg-secondary px-3 py-2.5 text-sm outline-none ring-1 ring-border">
            <option value="all">{t("كل الحالات")}</option>
            {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>

        <ul className="mt-6 divide-y divide-border border-y border-border">
          {shown.length === 0 && <li className="py-14 text-center text-sm text-muted-foreground">{loading ? '...' : t("لا توجد عناصر بعد.")}</li>}
          {shown.map((r) => (
            <li key={r.id} className="py-4">
              <div className="flex flex-wrap items-center gap-3">
                <button onClick={() => setOpen(open === r.id ? null : r.id)} className="min-w-0 flex-1 text-start">
                  <span className="block truncate font-bold">{r.name}</span>
                  <span dir="ltr" className="block truncate text-start text-xs text-muted-foreground">{r.email}</span>
                </button>
                {kind === 'bookings' && (
                  <span dir="ltr" className="text-sm text-foreground">{r.meeting_date} · {r.meeting_slot}</span>
                )}
                <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString('en-GB')}</span>
                <select value={r.status} onChange={(e) => void setStatus(r, e.target.value)} aria-label={t("تغيير الحالة")}
                  className={'rounded-full px-3 py-1.5 text-xs font-bold outline-none ' + (TONE[r.status] || 'bg-secondary')}>
                  {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k} className="bg-background text-foreground">{v}</option>)}
                </select>
                <Button variant="ghost" size="icon" onClick={() => setToDelete(r)} aria-label={t("حذف")}><Trash2 className="h-4 w-4 text-ember" /></Button>
              </div>
              {open === r.id && (
                <dl className="mt-4 grid gap-3 rounded-xl bg-secondary p-4 text-sm sm:grid-cols-2">
                  {r.company && <div><dt className="text-xs text-muted-foreground">{t("الشركة")}</dt><dd>{r.company}</dd></div>}
                  {r.service && <div><dt className="text-xs text-muted-foreground">{t("الخدمة")}</dt><dd>{r.service}</dd></div>}
                  {r.phone && <div><dt className="text-xs text-muted-foreground">{t("الهاتف")}</dt><dd dir="ltr" className="text-start">{r.phone}</dd></div>}
                  {r.topic && <div><dt className="text-xs text-muted-foreground">{t("الموضوع")}</dt><dd>{r.topic}</dd></div>}
                  <div className="sm:col-span-2"><dt className="text-xs text-muted-foreground">{t("الرسالة")}</dt><dd className="whitespace-pre-wrap leading-7">{r.message || '—'}</dd></div>
                  <div className="sm:col-span-2"><a href={'mailto:' + r.email} className="text-sm font-bold text-primary">{t("الرد بالبريد")}</a></div>
                </dl>
              )}
            </li>
          ))}
        </ul>
      </main>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("حذف هذا العنصر؟")}</AlertDialogTitle>
            <AlertDialogDescription>{t("سيُحذف نهائياً ولا يمكن التراجع.")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("إلغاء")}</AlertDialogCancel>
            <AlertDialogAction onClick={() => void remove()}>{t("حذف")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
