import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Bot, MessageCircle, Send, X } from 'lucide-react'
import { chantanAI, type ChatMessage } from '@/lib/chantan-ai'
import { CHANNELS, services } from '@/data/site'

const LANG_NAMES: Record<string, string> = { ar: 'Arabic', en: 'English', fr: 'French', es: 'Spanish', vi: 'Vietnamese', ja: 'Japanese', zh: 'Chinese', no: 'Norwegian', de: 'German', pt: 'Portuguese', ru: 'Russian', tr: 'Turkish', it: 'Italian', ko: 'Korean' }

const channelLinks = (): { label: string; href: string }[] => {
  const out: { label: string; href: string }[] = []
  if (CHANNELS.telegram) out.push({ label: 'Telegram', href: 'https://t.me/' + CHANNELS.telegram })
  if (CHANNELS.messenger) out.push({ label: 'Messenger', href: 'https://m.me/' + CHANNELS.messenger })
  if (CHANNELS.instagram) out.push({ label: 'Instagram', href: 'https://ig.me/m/' + CHANNELS.instagram })
  return out
}

export default function ChatWidget() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [msgs, setMsgs] = useState<ChatMessage[]>([])
  const end = useRef<HTMLDivElement>(null)
  const channels = channelLinks()

  const langCode = (i18n.language || 'ar').toLowerCase().split('-')[0]
  const langName = LANG_NAMES[langCode === 'nb' || langCode === 'nn' ? 'no' : langCode] || 'English'

  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, busy, open])
  // A new site language starts a fresh conversation, so earlier replies in another language can't pull the bot back.
  useEffect(() => { setMsgs([]) }, [langCode])

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || busy) return
    const next: ChatMessage[] = [...msgs, { role: 'user', content: text }]
    setMsgs(next)
    setInput('')
    setBusy(true)
    const system =
      'You are the assistant of Neuro Solutions, a company that builds AI automation, workflows, SaaS platforms, websites and apps with integrations, security, chatbots for messaging channels, analytics, CRM/ERP, and systems for renewable energy and financial/accounting sectors. A first working prototype is delivered within 7 days. Services: ' +
      services.map((s) => s.tag).join(', ') +
      '. ALWAYS write your reply in ' + langName + ' (the language the visitor selected on the website), even if earlier messages or the services list are in another language, in 1-4 short sentences. Never invent prices, clients or guarantees; for pricing say it depends on the project and a free 30-minute consultation gives a clear quote. Encourage booking a meeting on the Contact page.'
    try {
      const r = await chantanAI.chat({ messages: [{ role: 'system', content: system }, ...next.slice(-12).map((m, i, arr) => (i === arr.length - 1 && m.role === 'user' ? { ...m, content: m.content + '\n\n(Reply in ' + langName + '.)' } : m))], max_tokens: 400 })
      setMsgs([...next, { role: 'assistant', content: r.text }])
    } catch {
      setMsgs([...next, { role: 'assistant', content: t('المساعد غير متاح حالياً. يمكنك حجز موعد وسنرد عليك خلال 24 ساعة.') }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed bottom-5 end-5 z-40">
      {open && (
        <div className="mb-3 flex h-[28rem] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
          <div className="flex items-center justify-between border-b border-border bg-navy/60 px-4 py-3">
            <span className="flex items-center gap-2 text-sm font-bold"><Bot className="h-4 w-4 text-lime" />{t('مساعد Neuro الذكي')}</span>
            <button onClick={() => setOpen(false)} aria-label={t('إغلاق')} className="text-muted-foreground hover:text-primary"><X className="h-4 w-4" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            <p className="rounded-xl bg-secondary p-3 leading-7">{t('أهلاً! اسألني عن خدماتنا أو عن أتمتة عملك، وأجيبك فوراً.')}</p>
            {msgs.map((m, i) => (
              <p key={i} className={'max-w-[88%] whitespace-pre-wrap rounded-xl p-3 leading-7 ' + (m.role === 'user' ? 'ms-auto bg-primary text-primary-foreground' : 'bg-secondary')}>{m.content}</p>
            ))}
            {busy && <p className="w-fit rounded-xl bg-secondary p-3 text-muted-foreground">...</p>}
            <div ref={end} />
          </div>
          <div className="border-t border-border p-3">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
              <Link to="/contact" onClick={() => setOpen(false)} className="font-bold text-primary hover:underline">{t('احجز اجتماعاً')}</Link>
              {channels.map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="rounded-full bg-secondary px-3 py-1 text-muted-foreground transition-colors hover:text-primary">{t(c.label)}</a>
              ))}
            </div>
            <form onSubmit={send} className="flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('اكتب سؤالك...')} aria-label={t('اكتب سؤالك...')}
                className="min-w-0 flex-1 rounded-lg bg-secondary px-3 py-2.5 text-sm outline-none ring-1 ring-border focus:ring-2 focus:ring-primary" />
              <button type="submit" disabled={busy || !input.trim()} aria-label={t('إرسال')} className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition disabled:opacity-50">
                <Send className="h-4 w-4 rtl:-scale-x-100" />
              </button>
            </form>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label={t('محادثة مع المساعد الذكي')}
        className="ms-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow transition-transform hover:scale-105">
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  )
}
