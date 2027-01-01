import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Search, Rocket, LineChart } from 'lucide-react'
import { useTranslation } from 'react-i18next'

/** Thin gradient bar at the very top that fills as the visitor scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-primary via-azure to-ember rtl:origin-right"
    />
  )
}

const rowA = ['AI AUTOMATION', 'WORKFLOWS', 'SAAS PLATFORMS', 'CRM', 'ERP', 'RENEWABLE ENERGY', 'FINANCE SYSTEMS', 'SECURITY']
const rowB = ['HOSPITALITY', 'ANALYTICS', 'CHATBOTS', 'MOBILE APPS', 'INTEGRATIONS', 'ACCOUNTING', 'DATA PIPELINES', 'FDE']

export function MarqueeRow({ words, reverse = false, outline = false }: { words: string[]; reverse?: boolean; outline?: boolean }) {
  const list = [...words, ...words]
  return (
    <div dir="ltr" className="flex overflow-hidden">
      <div className={'marquee-track ' + (reverse ? 'marquee-rev' : '')}>
        {list.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center">
            <span
              className={'px-6 font-display text-4xl font-black tracking-tight md:px-10 md:text-7xl ' + (outline ? 'text-transparent' : 'text-foreground')}
              style={outline ? { WebkitTextStroke: '1.5px hsl(var(--foreground) / 0.45)' } : undefined}
            >{w}</span>
            <span className="h-2 w-2 shrink-0 rotate-45 bg-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}

/** Two counter-scrolling kinetic-type rows listing every domain we cover. */
export function DomainMarquee() {
  return (
    <section aria-hidden="true" className="relative overflow-hidden border-y border-border py-6 md:py-10">
      <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-24 bg-gradient-to-r from-background to-transparent rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-24 bg-gradient-to-l from-background to-transparent rtl:bg-gradient-to-r" />
      <MarqueeRow words={rowA} />
      <div className="mt-2 md:mt-4"><MarqueeRow words={rowB} reverse outline /></div>
    </section>
  )
}

export function Counter({ to, prefix = '', suffix = '' }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduced = useReducedMotion()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduced) { setV(to); return }
    const c = animate(0, to, { duration: 1.9, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, reduced])
  return <span ref={ref} dir="ltr" className="inline-block tabular-nums">{prefix}{v}{suffix}</span>
}

const kpis = [
  { to: 7, suffix: '', label: 'أيام حتى أول نموذج جاهز للإنتاج' },
  { to: 24, suffix: 'h', label: 'لتدقيق أولي لبنيتك التحتية' },
  { to: 10, suffix: '', label: 'مجالات تعمل بمنطق نشر واحد' },
  { to: 60, prefix: '−', suffix: '%', label: 'خفض متوقع في تكلفة المهام المتكررة' },
]

/** Big animated numbers with hairline dividers. */
export function KpiStrip() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <dl className="grid grid-cols-2 border-y border-border md:grid-cols-4">
          {kpis.map((k, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="group relative border-border px-4 py-10 md:px-8 md:py-14 [&:not(:first-child)]:md:border-s [&:nth-child(even)]:border-s [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0"
            >
              <dd className="font-display text-6xl font-black leading-none tracking-tight md:text-8xl">
                <span className="bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-transparent">
                  <Counter to={k.to} prefix={k.prefix} suffix={k.suffix} />
                </span>
              </dd>
              <dt className="mt-4 max-w-[16rem] text-sm leading-6 text-muted-foreground">{t(k.label)}</dt>
              <span className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-ember transition-transform duration-700 group-hover:scale-x-100 rtl:origin-right" />
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const steps = [
  { Icon: Search, word: 'تدقيق' },
  { Icon: Rocket, word: 'نشر' },
  { Icon: LineChart, word: 'قياس' },
]

/** Animated Audit → Deploy → Measure pipeline: line draws itself, a light pulse travels along it. */
export function FlowDiagram() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  return (
    <div className="mt-20 md:mt-28">
      <div className="relative mx-auto max-w-4xl">
        <motion.div
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-14 top-14 h-px origin-left bg-gradient-to-r from-primary via-azure to-ember rtl:origin-right"
        />
        {!reduced && (
          <div aria-hidden="true" className="absolute inset-x-14 top-14">
            <span className="pulse-run absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-foreground shadow-[0_0_16px_4px_hsl(var(--primary)/0.9)]" />
          </div>
        )}
        <div className="relative flex justify-between">
          {steps.map(({ Icon, word }, i) => (
            <motion.div
              key={word}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-28 flex-col items-center text-center"
            >
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-primary/40 bg-card shadow-glow">
                <span className="spin-slow absolute inset-1.5 rounded-full border border-dashed border-primary/50" />
                <Icon className="h-9 w-9 text-lime" strokeWidth={1.5} />
              </div>
              <span className="mt-5 font-display text-xs font-bold text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display text-xl font-black md:text-2xl">{t(word)}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
