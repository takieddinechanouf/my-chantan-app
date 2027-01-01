import { useTranslation } from 'react-i18next'
import { Clock, Mail, MessageSquareReply } from 'lucide-react'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import BookingForm from '@/components/BookingForm'
import ContactForm from '@/components/ContactForm'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { CONTACT_EMAIL } from '@/data/site'
import { usePageMeta } from '@/lib/usePageMeta'

export default function Contact() {
  const { t } = useTranslation()
  usePageMeta(t('حجز موعد والتواصل'), t("احجز اجتماعاً مجانياً مع فريق Neuro Solutions أو راسلنا مباشرة."))
  return (
    <Layout>
      <PageHero
        kicker={t('حجز موعد والتواصل')}
        title={t('اختر وقتاً، ونأتِ بالخطة')}
        lead={t('اجتماع من 30 دقيقة، مجاني، نخرج منه بتصور واضح لما يمكن أتمتته وكم سيوفّر لك.')}
      />
      <section className="pb-20 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1.4fr_0.8fr]">
          <MotionReveal><MotionItem><BookingForm /></MotionItem></MotionReveal>
          <MotionReveal>
            <ul className="divide-y divide-border/60 border-y border-border/60">
              <MotionItem>
                <li className="flex gap-4 py-6">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-lime" />
                  <div>
                    <h3 className="text-base font-bold">{t('راسلنا')}</h3>
                    <a href={'mailto:' + CONTACT_EMAIL} dir="ltr" className="mt-1 block text-start text-sm text-muted-foreground transition-colors hover:text-primary">{CONTACT_EMAIL}</a>
                  </div>
                </li>
              </MotionItem>
              <MotionItem>
                <li className="flex gap-4 py-6">
                  <MessageSquareReply className="mt-1 h-5 w-5 shrink-0 text-neon" />
                  <div>
                    <h3 className="text-base font-bold">{t('زمن الرد')}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t('نرد على كل رسالة خلال 24 ساعة.')}</p>
                  </div>
                </li>
              </MotionItem>
              <MotionItem>
                <li className="flex gap-4 py-6">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-azure" />
                  <div>
                    <h3 className="text-base font-bold">{t('مدة الاجتماع')}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t('30 دقيقة عبر الإنترنت، بلا التزام.')}</p>
                  </div>
                </li>
              </MotionItem>
            </ul>
            <div className="mt-10">
              <h3 className="mb-4 text-base font-bold">{t('أو أرسل لنا رسالة')}</h3>
              <ContactForm />
            </div>
          </MotionReveal>
        </div>
      </section>
    </Layout>
  )
}
