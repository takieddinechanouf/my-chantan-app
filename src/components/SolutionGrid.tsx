import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check } from 'lucide-react'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { GlowCard } from '@/components/PageGraphics'
import { accentText } from '@/data/site'
import type { Solution } from '@/data/energy'

export default function SolutionGrid({ items, base }: { items: Solution[]; base: 'energy' | 'finance' }) {
  const { t } = useTranslation()
  return (
    <MotionReveal className="grid gap-5 md:grid-cols-2">
      {items.map((s, i) => (
        <MotionItem key={s.slug ?? s.title} className="h-full">
          <GlowCard to={'/' + base + '/' + s.slug} index={i}>
            <h3 className={'max-w-[80%] font-display text-xl font-extrabold leading-snug transition-colors group-hover:text-primary'}>{t(s.title)}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{t(s.text)}</p>
            <ul className="mt-4 space-y-2 text-foreground">
              {s.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check className={'mt-0.5 h-4 w-4 shrink-0 ' + accentText[s.accent]} />
                  <span>{t(f)}</span>
                </li>
              ))}
            </ul>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
              {t('اقرأ التفاصيل')}
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:rotate-0 ltr:rotate-180" />
            </span>
          </GlowCard>
        </MotionItem>
      ))}
    </MotionReveal>
  )
}
