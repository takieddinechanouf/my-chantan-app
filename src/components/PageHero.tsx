import { Component, lazy, Suspense, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Cpu, Layers, LineChart, ShieldCheck, Sun, Wind, Zap } from 'lucide-react'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import WordStagger from '@/components/WordStagger'
import type { PageVariant } from '@/components/PageCore'

const PageCore = lazy(() => import('@/components/PageCore'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

const meta = {
  services: { ghost: 'SERVICES', A: Layers, B: Cpu, ca: 'text-lime', cb: 'text-neon' },
  energy: { ghost: 'ENERGY', A: Sun, B: Wind, ca: 'text-neon', cb: 'text-azure' },
  finance: { ghost: 'FINANCE', A: LineChart, B: ShieldCheck, ca: 'text-azure', cb: 'text-neon' },
  detail: { ghost: 'FDE', A: Cpu, B: Zap, ca: 'text-lime', cb: 'text-ember' },
} as const

interface Props { kicker: string; title: string; lead: string; children?: ReactNode; variant?: PageVariant }

export default function PageHero({ kicker, title, lead, children, variant }: Props) {
  const reduced = useReducedMotion()
  const [webgl] = useState(hasWebGL)
  if (!variant) {
    return (
      <section className="atmosphere aurora grain relative overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><p className="text-sm font-bold text-lime">{kicker}</p></MotionItem>
            <MotionItem><h1 className="mt-4 max-w-4xl text-4xl font-black md:text-6xl">{title}</h1></MotionItem>
            <MotionItem><p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{lead}</p></MotionItem>
            {children && <MotionItem><div className="mt-8">{children}</div></MotionItem>}
          </MotionReveal>
        </div>
      </section>
    )
  }
  const m = meta[variant]
  return (
    <section className="atmosphere aurora grain relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
      <div aria-hidden="true" className="grid-floor pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
      <span aria-hidden="true" dir="ltr" className="pointer-events-none absolute -bottom-8 start-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[9rem] font-black leading-none text-transparent md:text-[20rem]" style={{ WebkitTextStroke: '1px hsl(var(--foreground) / 0.07)' }}>{m.ghost}</span>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{kicker}</p></MotionItem>
          <WordStagger text={title} className="mt-4 font-display text-[clamp(2rem,4vw,3.75rem)] font-black leading-[1.15] tracking-tight" />
          <MotionItem><p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">{lead}</p></MotionItem>
          {children && <MotionItem><div className="mt-8">{children}</div></MotionItem>}
        </MotionReveal>
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-sm md:max-w-md"
          aria-hidden="true"
        >
          <div className="absolute inset-[16%] rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute inset-0">
            {webgl && <Boundary><Suspense fallback={null}><PageCore variant={variant} /></Suspense></Boundary>}
          </div>
          <div className="absolute -start-1 top-[12%] animate-float rounded-xl border border-white/10 bg-card/80 p-3 shadow-xl backdrop-blur-md md:-start-6">
            <m.A className={'h-6 w-6 ' + m.ca} strokeWidth={1.6} />
          </div>
          <div className="absolute -end-1 bottom-[16%] animate-float rounded-xl border border-white/10 bg-card/80 p-3 shadow-xl backdrop-blur-md md:-end-4" style={{ animationDelay: '1.4s' }}>
            <m.B className={'h-6 w-6 ' + m.cb} strokeWidth={1.6} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
