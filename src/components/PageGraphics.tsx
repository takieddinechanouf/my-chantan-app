import { useRef, type ElementType, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Tilt3D from '@/components/Tilt3D'
import { Counter, MarqueeRow } from '@/components/MotionGraphics'

const spot = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
  e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
}
const spotBg = 'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), hsl(var(--primary) / 0.28), transparent 60%)'

/** Two counter-scrolling kinetic-type rows. */
export function MarqueeStrip({ a, b }: { a: string[]; b: string[] }) {
  return (
    <section aria-hidden="true" className="relative overflow-hidden border-y border-border py-5 md:py-8">
      <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-24 bg-gradient-to-r from-background to-transparent rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-24 bg-gradient-to-l from-background to-transparent rtl:bg-gradient-to-r" />
      <MarqueeRow words={a} />
      <div className="mt-2 md:mt-3"><MarqueeRow words={b} reverse outline /></div>
    </section>
  )
}

/** Image with 3D tilt, scroll parallax, HUD corners and a scanning light line. */
export function ParallaxImage({ src, alt, className = '', arch = false, chip, eager = false }: { src: string; alt: string; className?: string; arch?: boolean; chip?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <Tilt3D className={className} amount={4}>
      <div ref={ref} className={'relative h-full w-full overflow-hidden border border-white/10 shadow-2xl ' + (arch ? 'rounded-t-[10rem] rounded-b-2xl' : 'rounded-2xl')}>
        <motion.img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ y: reduced ? 0 : y, scale: 1.18 }} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        {!reduced && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/15 to-transparent"
            initial={{ top: '-20%' }}
            animate={{ top: ['-20%', '110%'] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
          />
        )}
        <span aria-hidden="true" className="absolute start-3 top-3 h-5 w-5 border-s border-t border-white/60" />
        <span aria-hidden="true" className="absolute end-3 top-3 h-5 w-5 border-e border-t border-white/60" />
        <span aria-hidden="true" className="absolute bottom-3 start-3 h-5 w-5 border-b border-s border-white/60" />
        <span aria-hidden="true" className="absolute bottom-3 end-3 h-5 w-5 border-b border-e border-white/60" />
        {chip && (
          <span dir="ltr" className="absolute bottom-6 start-6 rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">{chip}</span>
        )}
      </div>
    </Tilt3D>
  )
}

/** Big number that counts up when the translated value starts with digits. */
export function BigStat({ value, label }: { value: string; label: string }) {
  const m = value.match(/^(\D*?)(\d+)(.*)$/)
  return (
    <div className="group relative border-t border-border px-1 pt-6 pb-4">
      <dd className="order-2 font-display text-6xl font-black leading-none tracking-tight md:text-7xl">
        <span className="bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-transparent">
          {m ? <>{m[1]}<Counter to={parseInt(m[2], 10)} />{m[3]}</> : value}
        </span>
      </dd>
      <dt className="mt-4 max-w-[18rem] text-sm leading-6 text-muted-foreground">{label}</dt>
      <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-ember transition-transform duration-700 group-hover:scale-x-100 rtl:origin-right" />
    </div>
  )
}

/** Card with spotlight, outlined number and 3D tilt. */
export function GlowCard({ to, index, children }: { to: string; index: number; children: ReactNode }) {
  return (
    <Tilt3D amount={3} className="h-full">
      <Link to={to} onMouseMove={spot} className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card/70 p-7 backdrop-blur transition-colors duration-500 hover:border-primary/60">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: spotBg }} />
        <span aria-hidden="true" dir="ltr" className="pointer-events-none absolute -end-1 -top-3 font-display text-8xl font-black leading-none text-transparent transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-110" style={{ WebkitTextStroke: '1px hsl(var(--foreground) / 0.18)' }}>{String(index + 1).padStart(2, '0')}</span>
        <div className="relative">{children}</div>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-primary via-azure to-ember transition-transform duration-700 group-hover:scale-x-100 rtl:origin-right" />
      </Link>
    </Tilt3D>
  )
}

/** Photo card: full-bleed image, spotlight, tilt. */
export function ImageCard({ to, index, image, tag, title, text }: { to: string; index: number; image: string; tag?: string; title: string; text: string }) {
  const { t } = useTranslation()
  return (
    <Tilt3D amount={4} className="h-full">
      <Link to={to} onMouseMove={spot} className="group relative block h-72 overflow-hidden rounded-2xl border border-white/10 bg-card shadow-lg">
        <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: spotBg }} />
        <span aria-hidden="true" dir="ltr" className="absolute start-5 top-4 font-display text-5xl font-black leading-none text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.6)' }}>{String(index + 1).padStart(2, '0')}</span>
        <span className="absolute end-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white opacity-0 transition-all duration-500 group-hover:bg-white group-hover:text-neutral-900 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" /></span>
        <div className="absolute inset-x-0 bottom-0 p-5">
          {tag && <p dir="ltr" className="text-start text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">{t(tag)}</p>}
          <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug text-white">{t(title)}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-white/75">{t(text)}</p>
        </div>
      </Link>
    </Tilt3D>
  )
}

/** Animated pipeline: nodes joined by a self-drawing line with a light pulse. */
export function PipelineDiagram({ nodes }: { nodes: { Icon: ElementType; label: string }[] }) {
  const reduced = useReducedMotion()
  return (
    <div className="relative mx-auto max-w-5xl">
      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-8 top-8 h-px origin-left bg-gradient-to-r from-primary via-azure to-ember md:inset-x-12 md:top-12 rtl:origin-right"
      />
      {!reduced && (
        <div aria-hidden="true" className="absolute inset-x-8 top-8 md:inset-x-12 md:top-12">
          <span className="pulse-run absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-foreground shadow-[0_0_16px_4px_hsl(var(--primary)/0.9)]" />
        </div>
      )}
      <div className="relative flex justify-between">
        {nodes.map(({ Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-16 flex-col items-center text-center md:w-24"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-primary/40 bg-card shadow-glow md:h-24 md:w-24">
              <span className="spin-slow absolute inset-1 rounded-full border border-dashed border-primary/50 md:inset-1.5" />
              <Icon className="h-6 w-6 text-lime md:h-8 md:w-8" strokeWidth={1.5} />
            </div>
            <span dir="ltr" className="mt-3 font-display text-[11px] font-black tracking-widest text-muted-foreground md:text-xs">{label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const BELL = 'M0,200 C130,200 170,40 300,40 S470,200 600,200'
const BARS = [60, 90, 75, 120, 105, 150, 135, 175, 160, 200, 185, 215]
const TREND = 'M20,190 C90,180 120,150 180,140 S280,100 340,90 S470,50 580,20'

/** Animated chart panel: production curve (energy) or growth bars + trend (finance). */
export function ChartPanel({ kind }: { kind: 'energy' | 'finance' }) {
  const reduced = useReducedMotion()
  const path = kind === 'energy' ? BELL : TREND
  const g = 'cg-' + kind
  return (
    <div dir="ltr" className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-4 backdrop-blur md:p-8">
      <div aria-hidden="true" className="grid-floor pointer-events-none absolute inset-0 opacity-30" />
      <svg viewBox="0 0 600 240" className="relative w-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.55" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={g + '-l'} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--azure))" />
            <stop offset="100%" stopColor="hsl(var(--ember))" />
          </linearGradient>
        </defs>
        {[40, 90, 140, 190].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="hsl(var(--foreground) / 0.08)" />)}
        {kind === 'finance' && BARS.map((h, i) => (
          <motion.rect key={i} x={14 + i * 49} width="30" rx="4" fill={'url(#' + g + ')'} stroke="hsl(var(--primary) / 0.5)"
            initial={reduced ? false : { height: 0, y: 230 }} whileInView={{ height: h, y: 230 - h }} viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }} />
        ))}
        {kind === 'energy' && (
          <motion.path d={BELL + ' L600,240 L0,240 Z'} fill={'url(#' + g + ')'}
            initial={reduced ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.6 }} />
        )}
        <motion.path d={path} fill="none" stroke={'url(#' + g + '-l)'} strokeWidth="3" strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 2, ease: 'easeInOut' }} />
        {!reduced && (
          <>
            <circle r="14" fill="hsl(var(--primary) / 0.25)"><animateMotion dur="6s" repeatCount="indefinite" path={path} /></circle>
            <circle r="5" fill="hsl(var(--foreground))"><animateMotion dur="6s" repeatCount="indefinite" path={path} /></circle>
          </>
        )}
      </svg>
      <div className="relative mt-2 flex justify-between font-display text-[11px] font-bold tracking-widest text-muted-foreground">
        {(kind === 'energy' ? ['06:00', '09:00', '12:00', '15:00', '18:00'] : ['Q1', 'Q2', 'Q3', 'Q4']).map((l) => <span key={l}>{l}</span>)}
      </div>
    </div>
  )
}
