import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, Send } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/chantan-db'

const field =
  'w-full rounded-lg bg-secondary px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none ring-1 ring-border transition focus:ring-2 focus:ring-primary'

const empty = { name: '', email: '', phone: '', topic: '', message: '' }

export default function ContactForm() {
  const { t, i18n } = useTranslation()
  const [f, setF] = useState(empty)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 5) {
      setError(t('أدخل اسمك وبريداً صحيحاً ورسالة قصيرة.'))
      return
    }
    setError('')
    setSending(true)
    try {
      const { error: err } = await supabase.from('contact_messages').insert({
        id: crypto.randomUUID(),
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.trim() || null,
        topic: f.topic.trim() || null,
        message: f.message.trim(),
        lang: i18n.language,
      })
      if (err) throw err
      const notification = await supabase.functions.invoke('notify-owner', {
        body: {
          type: 'contact', name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(),
          topic: f.topic.trim(), message: f.message.trim(), lang: i18n.language,
        },
      })
      if (notification.error || notification.data?.error) console.error('Contact notification failed', notification.error ?? notification.data.error)
      toast.success(t('وصلت رسالتك'))
      setDone(true)
    } catch {
      setError(t('تعذّر إرسال الرسالة الآن. حاول مجدداً بعد قليل.'))
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-secondary p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-neon" />
        <h3 className="mt-4 text-xl font-extrabold">{t('وصلت رسالتك')}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{t('سنرد عليك خلال 24 ساعة.')}</p>
        <Button variant="outline" className="mt-5" onClick={() => { setF(empty); setDone(false) }}>{t('إرسال رسالة أخرى')}</Button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} value={f.name} onChange={set('name')} placeholder={t('اسمك')} aria-label={t('الاسم الكامل')} autoComplete="name" />
        <input dir="ltr" type="email" className={field + ' text-start'} value={f.email} onChange={set('email')} placeholder="you@company.com" aria-label={t('البريد الإلكتروني')} autoComplete="email" />
        <input dir="ltr" type="tel" className={field + ' text-start'} value={f.phone} onChange={set('phone')} placeholder={t('الهاتف (اختياري)')} aria-label={t('الهاتف (اختياري)')} autoComplete="tel" />
        <input className={field} value={f.topic} onChange={set('topic')} placeholder={t('الموضوع (اختياري)')} aria-label={t('الموضوع (اختياري)')} />
      </div>
      <textarea rows={4} className={field} value={f.message} onChange={set('message')} placeholder={t('اكتب رسالتك هنا...')} aria-label={t('الرسالة')} />
      {error && <p role="alert" className="text-sm font-medium text-ember">{error}</p>}
      <Button type="submit" disabled={sending} variant="outline" size="lg"><Send className="me-2 h-4 w-4 rtl:-scale-x-100" />{sending ? t('جارٍ الإرسال...') : t('أرسل الرسالة')}</Button>
    </form>
  )
}
