import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { phases } from '@/data/site'

/** Pinned scroll-told section: the 7 days, lit phase by phase as you scroll. */
export default function SevenDays() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(phases.length - 1, Math.floor(v * phases.length))))
  const day = useTransform(scrollYProgress, [0, 1], [1, 7])
  const dayLabel = useTransform(day, (v) => String(Math.round(v)))
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section ref={ref} id="seven-days" className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <div>
            <p className="text-sm font-bold text-lime">{t('كيف نصل في سبعة أيام')}</p>
            <div className="mt-4 flex items-baseline gap-4">
              <motion.span className="outline-text font-display text-[7rem] font-black leading-none md:text-[11rem]">{dayLabel}</motion.span>
              <span className="font-display text-2xl font-bold text-muted-foreground">/ 7</span>
            </div>
            <div className="mt-6 h-1 w-full max-w-xs overflow-hidden rounded-full bg-secondary">
              <motion.div className="h-full bg-lime" style={{ width }} />
            </div>
          </div>
          <ol className="space-y-6 md:space-y-8">
            {phases.map((p, i) => (
              <li
                key={p.title}
                className={'transition-all duration-500 ' + (i === active ? 'ps-6 opacity-100' : 'ps-0 opacity-40')}
              >
                <span className={'text-xs font-bold ' + (i === active ? 'text-lime' : 'text-muted-foreground')}>{t(p.day)}</span>
                <h3 className={'mt-1 text-2xl font-extrabold transition-colors md:text-3xl ' + (i === active ? 'text-primary' : '')}>{t(p.title)}</h3>
                <p className={'mt-2 max-w-lg text-sm leading-7 text-muted-foreground transition-all duration-500 ' + (i === active ? 'block' : 'hidden md:block')}>
                  {t(p.text)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
