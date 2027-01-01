import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { PhotoGrid } from '@/components/PhotoGrid'
import { accentText, cases, quotes, services, stats } from '@/data/site'

export function GallerySection() {
  const { t } = useTranslation()
  const items = services.map((s) => ({
    src: s.image,
    alt: t(s.title),
    caption: t(s.title),
    href: '/services/' + s.id,
  }))
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t('ما نبنيه')}</p></MotionItem>
          <MotionItem><h2 className="mt-3 max-w-2xl text-3xl font-black md:text-5xl">{t('عشرة مجالات، منطق واحد: وقت أقل وتكلفة أقل.')}</h2></MotionItem>
          <MotionItem><div className="mt-10"><PhotoGrid items={items} /></div></MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}

export function Statement() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <MotionReveal>
          <MotionItem><h2 className="text-3xl font-black leading-tight md:text-6xl">{t('لا نبيع برمجيات. نُعيد إليك وقتك.')}</h2></MotionItem>
          <MotionItem>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {t('كل ساعة يقضيها فريقك في مهمة متكررة هي ساعة مسروقة من النمو. نحوّلها إلى سير عمل ذكي يعمل بلا توقف، بتكلفة أقل ومخاطر أقل.')}
            </p>
          </MotionItem>
          <MotionItem>
            <dl className="mt-12 grid grid-cols-2 gap-px md:grid-cols-4">
              {stats.map((s, i) => (
                <div key={i} className="border-t border-border px-2 pt-5 text-start">
                  <dt className="font-display text-3xl font-black text-lime md:text-4xl">{t(s.value)}</dt>
                  <dd className="mt-2 text-sm text-muted-foreground">{t(s.label)}</dd>
                </div>
              ))}
            </dl>
          </MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}

const accuracyPoints = [
  { title: 'صفر هدر.', text: 'كل خطأ بشري تمنعه الأتمتة يوفّر عليك ساعات من المراجعة وتكلفة إعادة العمل.', cls: 'text-lime' },
  { title: 'أقل يد عاملة على المهام المكررة.', text: 'فريقك يتفرغ للقرارات والنمو، وسير العمل يتولى الباقي.', cls: 'text-azure' },
  { title: 'وقت يعود إليك.', text: 'ما كان يستغرق أياماً من المتابعة اليدوية يتم في دقائق، ويصلك نموذج جاهز خلال 7 أيام.', cls: 'text-neon' },
  { title: 'تكلفة إجمالية أقل.', text: 'نخفض الإنفاق على الأجور والأخطاء والأدوات المتفرقة وتأخير التسليم، فتتراجع تكلفتك الكلية في كل بند.', cls: 'text-ember' },
]

export function AccuracyManifesto() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t('فلسفتنا')}</p></MotionItem>
          <MotionItem>
            <h2 className="mt-4 max-w-4xl font-display text-4xl font-black leading-[1.15] md:text-7xl">
              {t('نحن لا نبيع سوفتوير.')} <span className="text-lime">{t('نبيع الدقة.')}</span>
            </h2>
          </MotionItem>
          <MotionItem>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {t('السوفتوير يُنسخ ويُشترى من أي مكان. أما الدقة، أي أن يُنجَز كل إجراء مرة واحدة وبشكل صحيح، فهي ما يغيّر أرقام شركتك فعلاً.')}
            </p>
          </MotionItem>
          <div className="mt-12 grid gap-x-12 gap-y-2 border-t border-border md:grid-cols-2">
            {accuracyPoints.map((p) => (
              <MotionItem key={p.title}>
                <div className="border-b border-border py-7">
                  <h3 className={'font-display text-xl font-extrabold md:text-2xl ' + p.cls}>{t(p.title)}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground md:text-base">{t(p.text)}</p>
                </div>
              </MotionItem>
            ))}
          </div>
          <MotionItem>
            <p className="mt-10 font-display text-xl font-black md:text-3xl">
              {t('Neuro Solutions: دقة تعمل بدلاً منك، وتكلفة تنخفض مع كل يوم.')}
            </p>
          </MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}

export function ServiceRows() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t('الخدمات')}</p></MotionItem>
          <MotionItem><h2 className="mt-3 text-3xl font-black md:text-5xl">{t('كل ما تحتاجه، من مصدر واحد')}</h2></MotionItem>
          <div className="mt-10 border-t border-border">
            {services.map((s, i) => (
              <MotionItem key={s.id}>
                <Link
                  to={'/services/' + s.id}
                  className="group grid items-center gap-3 py-7 transition-colors hover:text-primary md:grid-cols-[5rem_1.2fr_1.5fr_2rem] md:gap-8"
                >
                  <span className={'font-display text-2xl font-black ' + accentText[s.accent]}>{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-xl font-extrabold md:text-2xl">{t(s.title)}</span>
                    <span dir="ltr" className="mt-1 block text-start text-xs text-muted-foreground">{t(s.tag)}</span>
                  </span>
                  <span className="text-sm leading-7 text-muted-foreground">{t(s.summary)}</span>
                  <ArrowLeft className="hidden h-5 w-5 transition-transform group-hover:-translate-x-1 md:block rtl:rotate-0 ltr:rotate-180" />
                </Link>
              </MotionItem>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}

export function CasePreview() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t('دراسات الحالة')}</p></MotionItem>
          <MotionItem><h2 className="mt-3 text-3xl font-black md:text-5xl">{t('أرقام تتحدث عن نفسها')}</h2></MotionItem>
          <div className="mt-10 border-t border-border">
            {cases.map((c) => (
              <MotionItem key={c.id}>
                <Link to={'/case-studies#' + c.id} className="group grid items-center gap-3 py-8 transition-colors hover:text-primary md:grid-cols-[1fr_2fr_1fr] md:gap-10">
                  <span className="font-display text-5xl font-black text-neon md:text-6xl">{t(c.results[0].value)}</span>
                  <span>
                    <span className="block font-display text-xl font-extrabold md:text-2xl">{t(c.title)}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{t(c.results[0].label)}</span>
                  </span>
                  <span className="text-sm text-muted-foreground md:text-end">{t(c.client)}</span>
                </Link>
              </MotionItem>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}

export function Quotes() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t('ماذا يقول العملاء')}</p></MotionItem>
          <div className="mt-8 grid gap-12 md:grid-cols-2">
            {quotes.map((q) => (
              <MotionItem key={q.name}>
                <blockquote>
                  <p className="font-display text-2xl font-bold leading-snug md:text-3xl">«{t(q.text)}»</p>
                  <footer className="mt-5 text-sm text-muted-foreground">
                    <span className="font-bold text-foreground">{t(q.name)}</span> — {t(q.origin)}
                  </footer>
                </blockquote>
              </MotionItem>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}

export function ContactCTA() {
  const { t } = useTranslation()
  return (
    <section className="atmosphere aurora grain relative overflow-hidden py-24 md:py-40">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <MotionReveal>
          <MotionItem><h2 className="text-4xl font-black md:text-7xl">{t('جاهز لتجربة أول نموذج؟')}</h2></MotionItem>
          <MotionItem><p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">{t('احجز اجتماعاً قصيراً مجانياً، وسنخبرك بما يمكن أتمتته في عملك خلال أسبوع.')}</p></MotionItem>
          <MotionItem>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg"><Link to="/contact">{t('احجز استشارة مجانية')}</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/case-studies">{t('شاهد النتائج')}</Link></Button>
            </div>
          </MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}
