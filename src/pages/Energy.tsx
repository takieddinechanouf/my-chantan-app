import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BatteryCharging, Factory, Gauge, Home, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import SolutionGrid from '@/components/SolutionGrid'
import EnergyCalculators from '@/components/EnergyCalculators'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import { BigStat, ChartPanel, MarqueeStrip, ParallaxImage, PipelineDiagram } from '@/components/PageGraphics'
import { energySolutions, energyStats } from '@/data/energy'
import { usePageMeta } from '@/lib/usePageMeta'

const rowA = ['SOLAR PV', 'WIND', 'BATTERY STORAGE', 'SCADA', 'PREDICTIVE MAINTENANCE', 'GRID', 'KWH', 'ROI']
const rowB = ['MONITORING', 'FORECASTING', 'BILLING', 'INVERTERS', 'TURBINES', 'MWH', 'KWP', 'AI']
const nodes = [
  { Icon: Sun, label: 'PV' },
  { Icon: Gauge, label: 'INV' },
  { Icon: BatteryCharging, label: 'BESS' },
  { Icon: Factory, label: 'GRID' },
  { Icon: Home, label: 'LOAD' },
]

export default function Energy() {
  const { t } = useTranslation()
  usePageMeta(t('حلول الطاقة المتجددة'), t('حاسبات الجدوى وتوقّع الإنتاج وحجم البطارية، وحلول المراقبة والصيانة التنبؤية لشركات الطاقة الشمسية والرياح.'))
  return (
    <Layout>
      <PageHero
        variant="energy"
        kicker={t('الطاقة المتجددة')}
        title={t('كل ما تحتاجه شركة طاقة متجددة، في منصة واحدة')}
        lead={t('من حساب الجدوى لعميلك قبل الزيارة، إلى توقّع الإنتاج ومراقبة المحطات والصيانة التنبؤية والفوترة.')}
      />
      <MarqueeStrip a={rowA} b={rowB} />
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <ParallaxImage src="/assets/energy-hero.webp" alt={t('محطة طاقة شمسية ورياح عند الغروب')} className="aspect-[16/9] md:aspect-[21/9]" eager />
          <dl className="mt-12 grid gap-8 md:grid-cols-3">
            {energyStats.map((s) => <BigStat key={s.label} value={t(s.value)} label={t(s.label)} />)}
          </dl>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <PipelineDiagram nodes={nodes} />
            <ChartPanel kind="energy" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><p className="text-sm font-bold text-lime">{t('جرّب بنفسك')}</p></MotionItem>
            <MotionItem><h2 className="mt-3 max-w-3xl font-display text-3xl font-black md:text-6xl">{t('حاسبات تعطيك الرقم قبل الاجتماع')}</h2></MotionItem>
            <MotionItem><div className="mt-10"><EnergyCalculators /></div></MotionItem>
          </MotionReveal>
        </div>
      </section>

      <section className="py-8 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem><p className="text-sm font-bold text-lime">{t('الحلول')}</p></MotionItem>
            <MotionItem><h2 className="mt-3 max-w-3xl font-display text-3xl font-black md:text-6xl">{t('عشرة حلول تغطي دورة حياة المحطة')}</h2></MotionItem>
          </MotionReveal>
          <div className="mt-10"><SolutionGrid items={energySolutions} base="energy" /></div>
          <div className="mt-10"><Button asChild size="lg"><Link to="/contact">{t('احجز عرضاً على بيانات محطتك')}</Link></Button></div>
        </div>
      </section>
      <ContactCTA />
    </Layout>
  )
}
