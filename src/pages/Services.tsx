import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import { KpiStrip } from '@/components/MotionGraphics'
import { MarqueeStrip, ParallaxImage } from '@/components/PageGraphics'
import { accentText, services } from '@/data/site'
import { usePageMeta } from '@/lib/usePageMeta'

const rowA = ['AI AUTOMATION', 'WORKFLOWS', 'SAAS', 'CRM', 'ERP', 'CHATBOTS', 'ANALYTICS', 'MOBILE']
const rowB = ['INTEGRATIONS', 'SECURITY', 'ENERGY', 'FINANCE', 'ACCOUNTING', 'HOSPITALITY', 'DATA', 'FDE']

export default function Services() {
  const { t } = useTranslation()
  const { hash } = useLocation()
  usePageMeta(t('الخدمات'), t("أتمتة الذكاء الاصطناعي، منصات SaaS، تكاملات، أمان، وحلول الطاقة المتجددة والأنظمة المالية والمحاسبية."))

  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
  }, [hash])

  return (
    <Layout>
      <PageHero
        variant="services"
        kicker={t('الخدمات')}
        title={t('حلول تقنية تعمل من أول أسبوع')}
        lead={t('عشر خدمات مترابطة، يمكنك أن تبدأ بواحدة منها وتضيف الباقي حين تحتاجه.')}
      />
      <MarqueeStrip a={rowA} b={rowB} />
      <div className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="relative scroll-mt-28 overflow-hidden border-t border-border py-14 md:py-24">
            <span aria-hidden="true" dir="ltr" className={'pointer-events-none absolute top-6 select-none font-display text-[12rem] font-black leading-none text-transparent md:text-[22rem] ' + (i % 2 === 1 ? 'start-0' : 'end-0')} style={{ WebkitTextStroke: '1px hsl(var(--foreground) / 0.07)' }}>{String(i + 1).padStart(2, '0')}</span>
            <MotionReveal className="relative grid items-center gap-10 md:grid-cols-12 md:gap-14">
              <MotionItem className={'md:col-span-5 ' + (i % 2 === 1 ? 'md:order-2' : '')}>
                <ParallaxImage src={s.image} alt={t(s.title)} arch chip={s.tag} className="aspect-[4/5]" />
              </MotionItem>
              <div className="md:col-span-7">
                <MotionItem>
                  <span className={'font-display text-5xl font-black ' + accentText[s.accent]}>{String(i + 1).padStart(2, '0')}</span>
                  <span dir="ltr" className="mt-2 block text-start text-xs font-bold uppercase tracking-widest text-muted-foreground">{t(s.tag)}</span>
                </MotionItem>
                <MotionItem><h2 className="mt-4 font-display text-3xl font-black md:text-5xl">{t(s.title)}</h2></MotionItem>
                <MotionItem><p className="mt-5 text-base leading-8 text-muted-foreground">{t(s.description)}</p></MotionItem>
                <MotionItem>
                  <ul className="mt-6 divide-y divide-border/60 border-y border-border/60">
                    {s.bullets.map((b) => (
                      <li key={b} className="group flex items-center gap-3 py-3 text-sm transition-transform duration-300 hover:translate-x-1 rtl:hover:-translate-x-1">
                        <Check className={'h-4 w-4 shrink-0 ' + accentText[s.accent]} />
                        <span>{t(b)}</span>
                      </li>
                    ))}
                  </ul>
                </MotionItem>
                <MotionItem>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild><Link to={'/services/' + s.id}>{t('اقرأ التفاصيل')}</Link></Button>
                    {s.href && <Button asChild variant="outline"><Link to={s.href}>{t('استكشف الحلول والحاسبات')}</Link></Button>}
                    <Button asChild variant="ghost"><Link to="/contact">{t('ناقش هذه الخدمة معنا')}</Link></Button>
                  </div>
                </MotionItem>
              </div>
            </MotionReveal>
          </section>
        ))}
      </div>
      <KpiStrip />
      <ContactCTA />
    </Layout>
  )
}
