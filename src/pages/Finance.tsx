import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { BookOpen, FileText, PieChart, ShieldCheck, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Layout from '@/components/Layout'
import PageHero from '@/components/PageHero'
import SolutionGrid from '@/components/SolutionGrid'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import { ContactCTA } from '@/components/HomeSections'
import { ChartPanel, MarqueeStrip, ParallaxImage, PipelineDiagram } from '@/components/PageGraphics'
import { financeGroups, financeSolutions } from '@/data/finance'
import { usePageMeta } from '@/lib/usePageMeta'
import { useFinanceCopy } from '@/components/FinanceCopy'

const rowA = ['ACCOUNTING', 'LEDGER', 'INVOICING', 'RECONCILIATION', 'TREASURY', 'FORECAST', 'AUDIT', 'ROI']
const rowB = ['MARKETS', 'PORTFOLIO', 'RISK', 'COMPLIANCE', 'FRAUD', 'CASH FLOW', 'ERP', 'AI']
const nodes = [
  { Icon: FileText, label: 'INVOICE' },
  { Icon: BookOpen, label: 'LEDGER' },
  { Icon: ShieldCheck, label: 'RISK' },
  { Icon: Wallet, label: 'CASH' },
  { Icon: PieChart, label: 'REPORT' },
]

export default function Finance() {
  const { t } = useTranslation()
  useFinanceCopy()
  const [group, setGroup] = useState('')
  usePageMeta(t('الأنظمة المالية والمحاسبية'), t('أتمتة المحاسبة، متابعة الأسواق والمحافظ، رصد الاحتيال والامتثال، والتدفق النقدي والتحصيل.'))
  const items = group ? financeSolutions.filter((s) => s.group === group) : financeSolutions
  return (
    <Layout>
      <PageHero
        variant="finance"
        kicker={t('الأنظمة المالية')}
        title={t('أنظمة مالية تُقفل أسرع وتُخطئ أقل')}
        lead={t('ستة عشر حلاً في أربعة محاور: المحاسبة، الأسواق والاستثمار، المخاطر والامتثال، والخزينة والتحصيل.')}
      />
      <MarqueeStrip a={rowA} b={rowB} />
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <ParallaxImage src="/assets/finance-hero.webp" alt={t('شاشة تداول وتحليل مالي')} className="aspect-[16/10]" eager />
            <ChartPanel kind="finance" />
          </div>
          <div className="mt-14"><PipelineDiagram nodes={nodes} /></div>
        </div>
      </section>
      <section className="py-8 pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <MotionReveal>
            <MotionItem>
              <div className="flex flex-wrap gap-2" role="tablist">
                {['', ...financeGroups].map((g) => (
                  <button
                    key={g || 'all'}
                    role="tab"
                    aria-selected={group === g}
                    onClick={() => setGroup(g)}
                    className={'relative rounded-lg px-4 py-2.5 text-sm font-bold ring-1 ring-border transition-colors ' + (group === g ? 'text-primary-foreground' : 'bg-secondary hover:text-primary')}
                  >
                    {group === g && <motion.span layoutId="fin-tab" className="absolute inset-0 -z-0 rounded-lg bg-primary shadow-glow" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    <span className="relative">{g ? t(g) : t('الكل')}</span>
                  </button>
                ))}
              </div>
            </MotionItem>
          </MotionReveal>
          <div className="mt-8" key={group}><SolutionGrid items={items} base="finance" /></div>
          <div className="mt-10"><Button asChild size="lg"><Link to="/contact">{t('ناقش نظامك المالي معنا')}</Link></Button></div>
        </div>
      </section>
      <ContactCTA />
    </Layout>
  )
}
