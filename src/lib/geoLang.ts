import i18n from '@/lib/i18n'

const FLAG = 'neuro:geo-done'
const set = (s: string) => new Set(s.split(' '))

// Country (ISO-2) -> site language. Anything not listed falls back to English.
const COUNTRY_LANG: [string, Set<string>][] = [
  ['ar', set('MA DZ TN LY EG SA AE QA KW BH OM JO LB SY IQ YE SD MR PS')],
  ['fr', set('FR BE LU MC SN CI CM CD MG ML BF NE TD GN BJ TG GA CG HT DJ')],
  ['es', set('ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY')],
  ['vi', set('VN')],
  ['ja', set('JP')],
  ['zh', set('CN TW HK MO SG')],
  ['ko', set('KR KP')],
  ['no', set('NO SJ')],
  ['de', set('DE AT LI')],
  ['pt', set('PT BR AO MZ')],
  ['ru', set('RU BY KZ KG')],
  ['tr', set('TR')],
  ['it', set('IT SM VA')],
]

const available = (l: string) => i18n.hasResourceBundle(l, 'translation')

function fromCountry(code: string): string {
  if (!code) return ''
  for (const [lang, countries] of COUNTRY_LANG) if (countries.has(code)) return lang
  return 'en'
}

function fromBrowser(): string {
  const raw = (navigator.language || '').toLowerCase().split('-')[0]
  if (raw === 'nb' || raw === 'nn') return 'no'
  return raw
}

async function lookupCountry(): Promise<string> {
  const endpoints: [string, (d: any) => string][] = [
    ['https://ipapi.co/json/', (d) => d.country_code],
    ['https://api.country.is/', (d) => d.country],
  ]
  for (const [url, pick] of endpoints) {
    try {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), 2500)
      const res = await fetch(url, { signal: ctrl.signal })
      clearTimeout(timer)
      if (res.ok) {
        const code = String(pick(await res.json()) || '').toUpperCase()
        if (code) return code
      }
    } catch {
      /* try the next provider */
    }
  }
  return ''
}

/** First visit only: pick the language from the visitor's IP country (fallback: browser language, then English). A manual choice always wins afterwards. */
export async function detectLanguage(): Promise<void> {
  try {
    if (localStorage.getItem(FLAG)) return
  } catch {
    return
  }
  const before = i18n.language
  const country = await lookupCountry()
  if (i18n.language !== before) {
    // the visitor already picked a language by hand while we were looking up
    try { localStorage.setItem(FLAG, '1') } catch { /* ignore */ }
    return
  }
  let lang = fromCountry(country)
  if (!lang || !available(lang)) lang = fromBrowser()
  if (!lang || !available(lang)) lang = 'en'
  try { localStorage.setItem(FLAG, '1') } catch { /* ignore */ }
  if (lang !== i18n.language && available(lang)) void i18n.changeLanguage(lang)
}
