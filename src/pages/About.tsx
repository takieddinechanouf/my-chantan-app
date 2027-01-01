import { useTranslation } from 'react-i18next'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import { savings, stats, values } from '@/data/site'
import { usePageMeta } from '@/lib/usePageMeta'

export default function About() {
  const { t } = useTranslation()
  usePageMeta(t('من نحن'), t("فريق صغير وسريع يبني حلول أتمتة ومنصات تخفض تكاليف عملائك وتوفّر وقتهم."))
  return (
    <Layout>
      <PageHero
        kicker={t('من نحن')}
        title={t('فريق صغير، سرعة كبيرة، أثر يُقاس')}
        lead={t('Neuro Solutions شركة متخصصة في أتمتة الذكاء الاصطناعي وبناء المنصات. نؤمن أن أفضل تقنية هي التي لا تلاحظها لأنها تؤدي عملها بصمت.')}
      />

      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-12 md:px-8">
          <MotionReveal className="md:col-span-5">
            <MotionItem>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] border border-border">
                <img src="/assets/about-team.webp" alt={t('فريق مهندسين يعمل معاً في غرفة مظلمة')} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-navy/25 mix-blend-multiply" />
              </div>
            </MotionItem>
          </MotionReveal>
          <MotionReveal className="md:col-span-7">
            <MotionItem><h2 className="text-3xl font-black md:text-4xl">{t('قيمتنا المضافة: نخفض ما تدفعه، ونرفع ما تنجزه')}</h2></MotionItem>
            <div className="mt-8 border-t border-border">
              {savings.map((s) => (
                <MotionItem key={s.title}>
                  <div className="border-b border-border/60 py-5">
                    <h3 className="text-xl font-extrabold text-neon">{t(s.title)}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{t(s.text)}</p>
                  </div>
                </MotionItem>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><p className="text-sm font-bold text-lime">{t('خبراتنا')}</p></MotionItem>
            <MotionItem><h2 className="mt-3 max-w-2xl text-3xl font-black md:text-4xl">{t('نعرف قطاعك لأننا عملنا بداخله')}</h2></MotionItem>
            <MotionItem>
              <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">
                {t('خبرتنا تمتد من أتمتة الذكاء الاصطناعي وسير العمل، إلى بناء منصات SaaS، وربط الأنظمة ببعضها، وتأمينها، مع تخصص عميق في الطاقة المتجددة والمحاسبة والأنظمة المالية.')}
              </p>
            </MotionItem>
            <MotionItem>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
                {stats.map((s, i) => (
                  <div key={i} className="border-t border-border pt-4">
                    <dt className="font-display text-3xl font-black text-lime">{t(s.value)}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{t(s.label)}</dd>
                  </div>
                ))}
              </dl>
            </MotionItem>
          </MotionReveal>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><p className="text-sm font-bold text-lime">{t('قيمنا')}</p></MotionItem>
            <div className="mt-6 border-t border-border">
              {values.map((v, i) => (
                <MotionItem key={v.title}>
                  <div className="grid gap-2 border-b border-border/60 py-6 transition-colors hover:text-primary md:grid-cols-[5rem_1fr_1.6fr] md:gap-8">
                    <span className="font-display text-xl font-black text-azure">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-xl font-extrabold">{t(v.title)}</h3>
                    <p className="text-sm leading-7 text-muted-foreground">{t(v.text)}</p>
                  </div>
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
