import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, CornerDownLeft } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { navItems, services, cases, faqs } from '@/data/site'
import { energySolutions } from '@/data/energy'
import { financeSolutions } from '@/data/finance'

interface Entry { label: string; hint: string; to: string }

export default function SiteSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  const entries = useMemo<Entry[]>(() => [
    ...navItems.map((n) => ({ label: t(n.label), hint: t('صفحة'), to: n.to })),
    ...services.map((s) => ({ label: t(s.title), hint: t('خدمة') + ' · ' + s.tag, to: '/services/' + s.id })),
    ...energySolutions.map((s) => ({ label: t(s.title), hint: t('الطاقة المتجددة'), to: '/energy/' + s.slug })),
    ...financeSolutions.map((s) => ({ label: t(s.title), hint: t('الأنظمة المالية'), to: '/finance/' + s.slug })),
    ...cases.map((c) => ({ label: t(c.title), hint: t('دراسة حالة') + ' · ' + t(c.sector), to: '/case-studies#' + c.id })),
    ...faqs.map((f) => ({ label: t(f.q), hint: t('سؤال شائع'), to: '/faq' })),
  ], [t])

  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return entries.slice(0, 8)
    return entries.filter((e) => (e.label + ' ' + e.hint).toLowerCase().includes(s)).slice(0, 10)
  }, [q, entries])

  const go = (to: string) => {
    onOpenChange(false)
    setQ('')
    navigate(to)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">{t('البحث في الموقع')}</DialogTitle>
        <DialogDescription className="sr-only">{t('ابحث عن خدمة أو صفحة أو سؤال')}</DialogDescription>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('ابحث عن خدمة أو صفحة أو سؤال...')}
            className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted-foreground">{t('لا توجد نتائج مطابقة')}</li>}
          {results.map((r, i) => (
            <li key={i}>
              <button
                onClick={() => go(r.to)}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-start transition-colors hover:bg-secondary hover:text-primary"
              >
                <span>
                  <span className="block text-sm font-medium">{r.label}</span>
                  <span className="block text-xs text-muted-foreground">{r.hint}</span>
                </span>
                <CornerDownLeft className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
