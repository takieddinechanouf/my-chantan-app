import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import Tilt3D from '@/components/Tilt3D'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import { cases } from '@/data/site'
import { usePageMeta } from '@/lib/usePageMeta'

const tint = ['text-lime', 'text-neon', 'text-azure']

export default function CaseStudies() {
  const { t } = useTranslation()
  const { hash } = useLocation()
  usePageMeta(t('دراسات الحالة'), t("نماذج أعمال بأرقام: خفض التكاليف ورفع الإنتاجية في الطاقة المتجددة والمحاسبة والأسواق المالية."))

  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
  }, [hash])

  return (
    <Layout>
      <PageHero
        kicker={t('دراسات الحالة')}
        title={t('نتائج حقيقية، وأرقام يمكن قياسها')}
        lead={t('ثلاثة نماذج من القطاعات التي نخدمها: ما كانت المشكلة، وماذا بنينا، وكم وفّرنا.')}
      />
      <div className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        {cases.map((c, i) => (
          <section key={c.id} id={c.id} className="scroll-mt-28 border-t border-border py-14 md:py-20">
            <MotionReveal className="grid items-start gap-10 md:grid-cols-12 md:gap-14">
              <MotionItem className={'md:col-span-5 ' + (i % 2 === 1 ? 'md:order-2' : '')}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] border border-border">
                  <img src={c.image} alt={t(c.title)} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-navy/25 mix-blend-multiply" />
                </div>
              </MotionItem>
              <div className="md:col-span-7">
                <MotionItem><p className="text-sm font-bold text-lime">{t(c.sector)} · {t(c.client)}</p></MotionItem>
                <MotionItem><h2 className="mt-3 text-3xl font-black md:text-4xl">{t(c.title)}</h2></MotionItem>
                <MotionItem>
                  <h3 className="mt-6 text-sm font-bold text-muted-foreground">{t('التحدي')}</h3>
                  <p className="mt-1 leading-8">{t(c.challenge)}</p>
                </MotionItem>
                <MotionItem>
                  <h3 className="mt-5 text-sm font-bold text-muted-foreground">{t('الحل')}</h3>
                  <p className="mt-1 leading-8">{t(c.solution)}</p>
                </MotionItem>
                <MotionItem>
                  <div className="mt-8 grid grid-cols-3 gap-3">
                    {c.results.map((r, k) => (
                      <Tilt3D key={r.label}>
                        <div className="h-full rounded-xl bg-secondary p-4">
                          <div className={'font-display text-2xl font-black md:text-3xl ' + tint[k % 3]}>{t(r.value)}</div>
                          <div className="mt-1 text-xs leading-5 text-muted-foreground">{t(r.label)}</div>
                        </div>
                      </Tilt3D>
                    ))}
                  </div>
                </MotionItem>
              </div>
            </MotionReveal>
          </section>
        ))}
      </div>
      <ContactCTA />
    </Layout>
  )
}
