import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import HeroScene from '@/components/HeroScene'
import WordStagger from '@/components/WordStagger'
import SevenDays from '@/components/SevenDays'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { AccuracyManifesto, CasePreview, ContactCTA, Quotes, Statement } from '@/components/HomeSections'
import { EnterpriseUseCases, FdePhilosophy, FounderProfile } from '@/components/EnterpriseSections'
import { WhatWeBuild } from '@/components/WhatWeBuild'
import { DomainMarquee, KpiStrip } from '@/components/MotionGraphics'
import { fdeHero } from '@/data/enterprise'
import { usePageMeta } from '@/lib/usePageMeta'

const Index = () => {
  const { t } = useTranslation()
  usePageMeta(t("أتمتة مؤسسية بنموذج هندسة النشر المباشر"), t("Neuro Solutions: استوديو هندسة النشر المباشر (FDE). نُدمج أتمتة الذكاء الاصطناعي داخل بنيتك التحتية عبر واجهات API آمنة، ونسلّم نموذجاً جاهزاً للإنتاج خلال 7 أيام."))

  return (
    <Layout>
      <section className="atmosphere aurora grain relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div aria-hidden="true" className="grid-floor pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
        <span aria-hidden="true" dir="ltr" className="pointer-events-none absolute -bottom-10 start-1/2 -translate-x-1/2 select-none font-display text-[16rem] font-black leading-none text-transparent md:text-[30rem]" style={{ WebkitTextStroke: '1px hsl(var(--foreground) / 0.08)' }}>{t("FDE")}</span>
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
          <MotionReveal delay={0}>
            <MotionItem><p className="text-sm font-bold text-lime">{t(fdeHero.eyebrow)}</p></MotionItem>
            <WordStagger
              text={t(fdeHero.headline)}
              className="mt-5 font-display text-[clamp(2.1rem,4.2vw,4rem)] font-black leading-[1.15] tracking-tight"
            />
            <MotionItem>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">{t(fdeHero.sub)}</p>
            </MotionItem>
            <MotionItem>
              <p className="mt-4 max-w-xl border-s-2 border-primary ps-4 text-base leading-7 text-foreground">{t(fdeHero.value)}</p>
            </MotionItem>
            <MotionItem>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link to="/contact">{t(fdeHero.cta)}</Link></Button>
                <Button asChild size="lg" variant="outline"><a href="#seven-days">{t(fdeHero.ctaSecondary)}</a></Button>
              </div>
            </MotionItem>
            <MotionItem>
              <p className="mt-8 border-t border-border pt-4 text-xs text-muted-foreground">{t(fdeHero.trust)}</p>
            </MotionItem>
          </MotionReveal>
          <HeroScene />
        </div>
      </section>

      <DomainMarquee />
      <KpiStrip />
      <FdePhilosophy />
      <WhatWeBuild />
      <Statement />
      <SevenDays />
      <EnterpriseUseCases />
      <AccuracyManifesto />
      <CasePreview />
      <Quotes />
      <FounderProfile />
      <ContactCTA />
    </Layout>
  )
}

export default Index
