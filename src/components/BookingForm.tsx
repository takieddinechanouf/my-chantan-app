import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarCheck, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { CONTACT_EMAIL, services } from '@/data/site'
import { supabase } from '@/lib/chantan-db'

const field =
  'w-full rounded-lg bg-secondary px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none ring-1 ring-border transition focus:ring-2 focus:ring-primary'
const slots = ['10:00', '11:30', '14:00', '15:30', '17:00']

type Form = { name: string; email: string; company: string; service: string; date: string; slot: string; msg: string }
const empty: Form = { name: '', email: '', company: '', service: '', date: '', slot: '', msg: '' }

export default function BookingForm() {
  const { t, i18n } = useTranslation()
  const [sending, setSending] = useState(false)
  const [f, setF] = useState<Form>(empty)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const today = new Date().toISOString().slice(0, 10)

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) {
      setError(t('أدخل اسمك وبريداً إلكترونياً صحيحاً.'))
      return
    }
    if (!f.date || !f.slot) {
      setError(t('اختر التاريخ والوقت المناسبين للاجتماع.'))
      return
    }
    setError('')
    setSending(true)
    try {
      const { error: err } = await supabase.from('bookings').insert({
        id: crypto.randomUUID(),
        name: f.name.trim(),
        email: f.email.trim(),
        company: f.company.trim() || null,
        service: f.service || null,
        meeting_date: f.date,
        meeting_slot: f.slot,
        message: f.msg.trim() || null,
        lang: i18n.language,
      })
      if (err) throw err
      const notification = await supabase.functions.invoke('notify-owner', {
        body: {
          type: 'booking', name: f.name.trim(), email: f.email.trim(), company: f.company.trim(),
          service: f.service, date: f.date, slot: f.slot, message: f.msg.trim(), lang: i18n.language,
        },
      })
      if (notification.error || notification.data?.error) console.error('Booking notification failed', notification.error ?? notification.data.error)
      toast.success(t('تم استلام طلب الحجز'))
      setDone(true)
    } catch {
      setError(t('تعذّر إرسال الطلب الآن. حاول مجدداً أو راسلنا عبر البريد.'))
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-secondary p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-neon" />
        <h3 className="mt-4 text-2xl font-extrabold">{t('استلمنا طلب الحجز')}</h3>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {t('سنؤكد الموعد عبر بريدك خلال 24 ساعة. لأي استفسار عاجل راسلنا على')}{' '}
          <span dir="ltr" className="text-foreground">{CONTACT_EMAIL}</span>
        </p>
        <Button variant="outline" className="mt-6" onClick={() => { setF(empty); setDone(false) }}>{t('حجز موعد آخر')}</Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium">{t('الاسم الكامل')}
          <input className={field + ' mt-2'} value={f.name} onChange={set('name')} placeholder={t('اسمك')} autoComplete="name" />
        </label>
        <label className="block text-sm font-medium">{t('البريد الإلكتروني')}
          <input dir="ltr" type="email" className={field + ' mt-2 text-start'} value={f.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" />
        </label>
        <label className="block text-sm font-medium">{t('الشركة')}
          <input className={field + ' mt-2'} value={f.company} onChange={set('company')} placeholder={t('اسم شركتك')} autoComplete="organization" />
        </label>
        <label className="block text-sm font-medium">{t('الخدمة المطلوبة')}
          <select className={field + ' mt-2'} value={f.service} onChange={set('service')}>
            <option value="">{t('اختر خدمة')}</option>
            {services.map((s) => <option key={s.id} value={t(s.title)}>{t(s.title)}</option>)}
          </select>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium">{t('تاريخ الاجتماع')}
          <input type="date" min={today} className={field + ' mt-2'} value={f.date} onChange={set('date')} />
        </label>
        <p className="mt-5 text-sm font-medium">{t('الوقت المناسب')}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {slots.map((s) => (
            <button
              type="button"
              key={s}
              dir="ltr"
              onClick={() => setF((p) => ({ ...p, slot: s }))}
              className={'rounded-lg px-4 py-2 text-sm font-medium ring-1 transition-colors ' + (f.slot === s ? 'bg-primary text-primary-foreground ring-primary' : 'bg-secondary ring-border hover:text-primary')}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <label className="block text-sm font-medium">{t('ما الذي تريد أتمتته؟')}
        <textarea rows={4} className={field + ' mt-2'} value={f.msg} onChange={set('msg')} placeholder={t('صف لنا العملية التي تستهلك وقتك...')} />
      </label>

      {error && <p role="alert" className="text-sm font-medium text-ember">{error}</p>}
      <Button type="submit" size="lg" disabled={sending} className="w-full md:w-auto"><CalendarCheck className="me-2 h-5 w-5" />{sending ? t('جارٍ الإرسال...') : t('احجز الاجتماع')}</Button>
    </form>
  )
}
