import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import Tilt3D from '@/components/Tilt3D'
import { FlowDiagram } from '@/components/MotionGraphics'
import { whatWeBuild } from '@/data/enterprise'
import { services } from '@/data/site'

type Svc = (typeof services)[number]

function ServiceCard({ s, i }: { s: Svc; i: number }) {
  const { t } = useTranslation()
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.07 }}
      className="h-full"
    >
      <Tilt3D amount={4} className="h-full">
        <Link
          to={s.href || '/services/' + s.id}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
            e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
          }}
          className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-card shadow-lg"
        >
          <img src={s.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: 'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), hsl(var(--primary) / 0.35), transparent 60%)' }}
          />
          <span
            className="absolute start-5 top-4 font-display text-6xl font-black leading-none text-transparent"
            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.6)' }}
          >{String(i + 1).padStart(2, '0')}</span>
          <span className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:bg-white group-hover:text-neutral-900">
            <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100" />
          </span>
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p dir="ltr" className="text-start text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">{t(s.tag)}</p>
            <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-white md:text-2xl">{t(s.title)}</h3>
            <p className="mt-2 max-h-24 overflow-hidden text-sm leading-6 text-white/75 transition-all duration-500 md:max-h-0 md:opacity-0 md:group-hover:max-h-24 md:group-hover:opacity-100">{t(s.summary)}</p>
          </div>
        </Link>
      </Tilt3D>
    </motion.div>
  )
}

export function WhatWeBuild() {
  const { t } = useTranslation()
  const last = services.length - 1
  return (
    <section className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t(whatWeBuild.eyebrow)}</p></MotionItem>
          <MotionItem><h2 className="mt-3 max-w-4xl font-display text-4xl font-black leading-[1.15] md:text-7xl">{t(whatWeBuild.title)}</h2></MotionItem>
          <MotionItem><p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{t(whatWeBuild.intro)}</p></MotionItem>
        </MotionReveal>
        <div className="mt-12 grid auto-rows-[22rem] gap-4 sm:grid-cols-2 md:auto-rows-[25rem] lg:grid-cols-4">
          {services.map((s, i) => (
            <div key={s.id} className={i === 0 || i === last ? 'sm:col-span-2' : ''}>
              <ServiceCard s={s} i={i} />
            </div>
          ))}
        </div>
        <FlowDiagram />
      </div>
    </section>
  )
}
