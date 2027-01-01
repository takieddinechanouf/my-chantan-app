import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import Tilt3D from '@/components/Tilt3D'
import { ImageCard, ParallaxImage } from '@/components/PageGraphics'
import { motion } from 'framer-motion'
import { accentText, phases, savings, services } from '@/data/site'
import { serviceDetails as details } from '@/data/serviceDetails'
import { usePageMeta } from '@/lib/usePageMeta'


export default function ServiceDetail() {
  const { id } = useParams()
  const { t } = useTranslation()
  const idx = services.findIndex((s) => s.id === id)
  const s = services[idx]
  usePageMeta(s ? t(s.title) : '', s ? t(s.summary) : '')
  if (!s) return <Navigate to="/services" replace />

  const paragraphs = (details.find((d) => d.id === s.id)?.paragraphs ?? [s.description]).map((p) => t(p))
  const related = [1, 2, 3].map((k) => services[(idx + k) % services.length])

  return (
    <Layout>
      <PageHero variant="detail" kicker={t(s.tag)} title={t(s.title)} lead={t(s.summary)}>
        <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180 ltr:rotate-0" />
          {t('كل الخدمات')}
        </Link>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 md:grid-cols-12 md:gap-14 md:px-8">
          <div className="md:col-span-5 md:sticky md:top-28">
            <ParallaxImage src={s.image} alt={t(s.title)} arch chip={s.tag} className="aspect-[4/5]" eager />
          </div>
          <MotionReveal className="md:col-span-7">
            <MotionItem><h2 className="text-2xl font-black md:text-3xl">{t('ما هي هذه الخدمة؟')}</h2></MotionItem>
            {paragraphs.map((p, i) => (
              <MotionItem key={i}><p className="mt-5 text-base leading-8 text-muted-foreground">{t(p)}</p></MotionItem>
            ))}
            <MotionItem><h2 className="mt-12 text-2xl font-black md:text-3xl">{t('ما الذي تحصل عليه')}</h2></MotionItem>
            <MotionItem>
              <ul className="mt-5 divide-y divide-border/60 border-y border-border/60">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 py-3.5 text-sm">
                    <Check className={'h-4 w-4 shrink-0 ' + accentText[s.accent]} />
                    <span>{t(b)}</span>
                  </li>
                ))}
              </ul>
            </MotionItem>
            <MotionItem>
              <div className="mt-8 flex flex-wrap gap-3">
                {s.href && <Button asChild variant="outline"><Link to={s.href}>{t('استكشف الحلول والحاسبات')}</Link></Button>}
                <Button asChild><Link to="/contact">{t('ناقش هذه الخدمة معنا')}</Link></Button>
              </div>
            </MotionItem>
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><p className="text-sm font-bold text-lime">{t('كيف نعمل')}</p></MotionItem>
            <MotionItem><h2 className="mt-3 max-w-3xl font-display text-3xl font-black md:text-6xl">{t('من الفكرة إلى نموذج يعمل في سبعة أيام')}</h2></MotionItem>
            <div className="relative mt-14 grid gap-x-8 gap-y-10 md:grid-cols-4">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-6 top-5 hidden h-px origin-left bg-gradient-to-r from-primary via-azure to-ember md:block rtl:origin-right"
              />
              {phases.map((p, i) => (
                <MotionItem key={p.day}>
                  <div className="relative">
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/50 bg-card font-display text-sm font-black text-lime shadow-glow">
                      <span className="spin-slow absolute inset-0.5 rounded-full border border-dashed border-primary/40" />
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-4 block font-display text-xs font-black uppercase tracking-widest text-lime">{t(p.day)}</span>
                    <h3 className="mt-2 text-lg font-extrabold">{t(p.title)}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{t(p.text)}</p>
                  </div>
                </MotionItem>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal className="grid gap-5 md:grid-cols-3">
            {savings.map((v, i) => (
              <MotionItem key={v.title} className="h-full">
                <Tilt3D amount={5} className="h-full">
                  <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card/70 p-7 backdrop-blur">
                    <span aria-hidden="true" dir="ltr" className="pointer-events-none absolute -end-1 -top-3 font-display text-8xl font-black leading-none text-transparent" style={{ WebkitTextStroke: '1px hsl(var(--foreground) / 0.16)' }}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="relative text-lg font-extrabold">{t(v.title)}</h3>
                    <p className="relative mt-2 text-sm leading-7 text-muted-foreground">{t(v.text)}</p>
                  </div>
                </Tilt3D>
              </MotionItem>
            ))}
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><h2 className="font-display text-3xl font-black md:text-5xl">{t('خدمات أخرى قد تهمك')}</h2></MotionItem>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <MotionItem key={r.id}>
                  <ImageCard to={'/services/' + r.id} index={services.findIndex((x) => x.id === r.id)} image={r.image} tag={r.tag} title={r.title} text={r.summary} />
                </MotionItem>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>
      <ContactCTA />
    </Layout>
  )
}
