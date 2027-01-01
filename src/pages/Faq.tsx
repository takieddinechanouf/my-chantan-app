import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import { faqs } from '@/data/site'
import { usePageMeta } from '@/lib/usePageMeta'

export default function Faq() {
  const { t, i18n } = useTranslation()
  usePageMeta(t('الأسئلة الشائعة'), t('إجابات سريعة عن التكلفة والمدة والأمان والتكامل في مشاريع الأتمتة والمنصات.'))

  // FAQ structured data for Google
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'faq-ld'
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })),
    })
    document.head.appendChild(el)
    return () => { el.remove() }
  }, [t, i18n.language])

  return (
    <Layout>
      <PageHero
        kicker={t('الأسئلة الشائعة')}
        title={t('أسئلة يطرحها كل عميل قبل أن يبدأ')}
        lead={t('إجابات قصيرة وواضحة. وإن لم تجد سؤالك هنا، اكتب لنا ونرد خلال 24 ساعة.')}
      />
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={'q' + i} className="border-border/60">
                <AccordionTrigger className="py-6 text-start text-lg font-bold hover:text-primary hover:no-underline">{t(f.q)}</AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-8 text-muted-foreground">{t(f.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 text-center">
            <Button asChild size="lg"><Link to="/contact">{t('اسألنا مباشرة')}</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
