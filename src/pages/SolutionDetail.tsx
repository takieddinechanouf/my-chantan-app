import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import { GlowCard, ParallaxImage } from '@/components/PageGraphics'
import { accentText } from '@/data/site'
import { energySolutions } from '@/data/energy'
import { financeSolutions } from '@/data/finance'
import { solutionDetails as details } from '@/data/solutionDetails'
import { usePageMeta } from '@/lib/usePageMeta'


const config = {
  energy: {
    list: energySolutions,
    kicker: 'الطاقة المتجددة',
    back: 'كل حلول الطاقة المتجددة',
    image: '/assets/energy-hero.webp',
    cta: 'احجز عرضاً على بيانات محطتك',
  },
  finance: {
    list: financeSolutions,
    kicker: 'الأنظمة المالية',
    back: 'كل الحلول المالية',
    image: '/assets/finance-hero.webp',
    cta: 'ناقش نظامك المالي معنا',
  },
}

export default function SolutionDetail({ section }: { section: 'energy' | 'finance' }) {
  const { slug } = useParams()
  const { t } = useTranslation()
  const c = config[section]
  const idx = c.list.findIndex((s) => s.slug === slug)
  const s = c.list[idx]
  usePageMeta(s ? t(s.title) : '', s ? t(s.text) : '')
  if (!s) return <Navigate to={'/' + section} replace />

  const paragraphs = (details.find((d) => d.id === section + ':' + s.slug)?.paragraphs ?? [s.text]).map((p) => t(p))
  const more = [1, 2, 3, 4].map((k) => c.list[(idx + k) % c.list.length])

  return (
    <Layout>
      <PageHero variant={section === 'energy' ? 'energy' : 'finance'} kicker={t(s.group ? s.group : c.kicker)} title={t(s.title)} lead={t(s.text)}>
        <Link to={'/' + section} className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180 ltr:rotate-0" />
          {t(c.back)}
        </Link>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <ParallaxImage src={c.image} alt={t(s.title)} className="aspect-[16/9] md:aspect-[21/9]" eager />
          <MotionReveal className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <MotionItem><h2 className="text-2xl font-black md:text-3xl">{t('عن هذا الحل')}</h2></MotionItem>
              {paragraphs.map((p, i) => (
                <MotionItem key={i}><p className="mt-5 text-base leading-8 text-muted-foreground">{t(p)}</p></MotionItem>
              ))}
            </div>
            <div className="md:col-span-5">
              <MotionItem><h2 className="text-2xl font-black md:text-3xl">{t('ما تتضمنه')}</h2></MotionItem>
              <MotionItem>
                <ul className="mt-5 divide-y divide-border/60 border-y border-border/60">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 py-3.5 text-sm transition-transform duration-300 hover:translate-x-1 rtl:hover:-translate-x-1">
                      <Check className={'mt-0.5 h-4 w-4 shrink-0 ' + accentText[s.accent]} />
                      <span>{t(f)}</span>
                    </li>
                  ))}
                </ul>
              </MotionItem>
              <MotionItem>
                <div className="mt-8"><Button asChild size="lg"><Link to="/contact">{t(c.cta)}</Link></Button></div>
              </MotionItem>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-8 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><h2 className="font-display text-3xl font-black md:text-5xl">{t('حلول أخرى قد تهمك')}</h2></MotionItem>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {more.map((r) => (
                <MotionItem key={r.slug} className="h-full">
                  <GlowCard to={'/' + section + '/' + r.slug} index={c.list.findIndex((x) => x.slug === r.slug)}>
                    <span className="block max-w-[80%] font-display text-xl font-extrabold transition-colors group-hover:text-primary">{t(r.title)}</span>
                    <span className="mt-2 block text-sm leading-7 text-muted-foreground">{t(r.text)}</span>
                  </GlowCard>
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
