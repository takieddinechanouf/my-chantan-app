// chantan:public
import { corsHeaders, handleCors } from '../_shared/cors.ts'

const ownerEmail = 'neurosolutionsai@gmail.com'
const recentByIp = new Map<string, number[]>()

type Payload = {
  type?: unknown
  name?: unknown
  email?: unknown
  company?: unknown
  service?: unknown
  date?: unknown
  slot?: unknown
  phone?: unknown
  topic?: unknown
  message?: unknown
  lang?: unknown
}

const text = (value: unknown, max = 1200) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char] ?? char))
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, 'Content-Type': 'application/json' },
})

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return handleCors()
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const now = Date.now()
    const recent = (recentByIp.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000)
    if (recent.length >= 4) return json({ error: 'Too many notifications. Please try again later.' }, 429)
    recent.push(now)
    recentByIp.set(ip, recent)

    const body = await req.json().catch(() => null) as Payload | null
    if (!body || !['booking', 'contact'].includes(String(body.type))) return json({ error: 'Invalid submission type.' }, 400)
    const kind = body.type as 'booking' | 'contact'
    const name = text(body.name, 120)
    const email = text(body.email, 254)
    const message = text(body.message, 3000)
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) return json({ error: 'Name and valid email are required.' }, 400)
    if (kind === 'contact' && message.length < 5) return json({ error: 'A message is required.' }, 400)

    const key = Deno.env.get('RESEND_API_KEY')
    if (!key) return json({ error: 'Email notifications are not configured yet.' }, 503)

    const fields: Array<[string, string]> = kind === 'booking'
      ? [
          ['Name', name], ['Email', email], ['Company', text(body.company, 160)],
          ['Requested service', text(body.service, 160)], ['Meeting date', text(body.date, 40)],
          ['Meeting time', text(body.slot, 40)], ['Message', message], ['Visitor language', text(body.lang, 20)],
        ]
      : [
          ['Name', name], ['Email', email], ['Phone', text(body.phone, 60)],
          ['Topic', text(body.topic, 160)], ['Message', message], ['Visitor language', text(body.lang, 20)],
        ]

    const heading = kind === 'booking' ? 'New booking request' : 'New contact message'
    const htmlRows = fields.map(([label, value]) =>
      `<tr><th align="left" valign="top" style="padding:8px 12px;border-bottom:1px solid #e5e7eb">${escapeHtml(label)}</th><td dir="auto" style="padding:8px 12px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(value || '—')}</td></tr>`,
    ).join('')
    const plainText = `${heading}\n\n${fields.map(([label, value]) => `${label}: ${value || '—'}`).join('\n')}`

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Chantan <onboarding@resend.dev>',
        to: [ownerEmail],
        reply_to: email,
        subject: `${heading} — Neuro Solutions`,
        html: `<div style="font-family:Arial,sans-serif;color:#172033"><h2>${heading}</h2><table style="border-collapse:collapse;width:100%;max-width:720px">${htmlRows}</table></div>`,
        text: plainText,
      }),
    })
    const responseText = await response.text()
    if (!response.ok) return json({ error: 'Email provider rejected the message.', detail: responseText.slice(0, 500) }, 502)
    let result: unknown = {}
    try { result = JSON.parse(responseText) } catch { return json({ error: 'Email provider returned an invalid response.' }, 502) }
    return json({ ok: true, result })
  } catch (error) {
    return json({ error: String((error as Error)?.message || error) }, 500)
  }
})
