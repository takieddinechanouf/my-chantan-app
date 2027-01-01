import { Component, lazy, Suspense, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Workflow, ShieldCheck, Zap, Timer, TrendingDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const NeuralCore = lazy(() => import('@/components/NeuralCore'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

class CoreBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

/** Hero visual: a real WebGL neural core + floating cards at different depths, tilting with the mouse. */
export default function HeroScene() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const [webgl] = useState(hasWebGL)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 18 })
  const sy = useSpring(my, { stiffness: 70, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])

  const fallback = (
    <img src="/assets/hero-orb.webp" loading="eager" decoding="async" alt={t('مكعب شبكة عصبية متوهج يمثل أنظمة الذكاء الاصطناعي المتكاملة')} className="orb-spin absolute inset-x-0 top-[6%] h-[80%] w-full object-contain drop-shadow-[0_20px_60px_hsl(var(--primary)/0.5)]" />
  )

  return (
    <div
      className="relative mx-auto w-full max-w-md"
      style={{ perspective: 1300 }}
      onMouseMove={(e) => {
        if (reduced) return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={reduced ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative"
      >
        <div className="relative aspect-square md:aspect-[4/5]">
          <div className="absolute inset-[14%] rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
          <div className="absolute inset-0 md:-inset-x-4" role="img" aria-label={t('مكعب شبكة عصبية متوهج يمثل أنظمة الذكاء الاصطناعي المتكاملة')}>
            {webgl ? (
              <CoreBoundary fallback={fallback}>
                <Suspense fallback={fallback}><NeuralCore /></Suspense>
              </CoreBoundary>
            ) : fallback}
          </div>
        </div>

        <div className="absolute -start-2 top-[14%] md:-start-8" style={{ transform: 'translateZ(90px)' }}>
          <div className="animate-float rounded-xl border border-lime/40 bg-card/80 px-4 py-3 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-3">
              <Timer className="h-5 w-5 text-lime" />
              <div>
                <div className="font-display text-xl font-extrabold leading-none text-lime">{t('7 أيام')}</div>
                <div className="mt-1 text-xs text-muted-foreground">{t('من الفكرة إلى نموذج يعمل')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -end-2 top-[50%] md:-end-4" style={{ transform: 'translateZ(120px)' }}>
          <div className="animate-float rounded-xl border border-neon/40 bg-card/80 px-4 py-3 shadow-xl backdrop-blur-md" style={{ animationDelay: '1.2s' }}>
            <div className="flex items-center gap-3">
              <TrendingDown className="h-5 w-5 text-neon" />
              <div>
                <div className="font-display text-xl font-extrabold leading-none text-neon">{t('−60% تكاليف')}</div>
                <div className="mt-1 text-xs text-muted-foreground">{t('في العمليات المتكررة')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[6%] start-[8%]" style={{ transform: 'translateZ(70px)' }}>
          <div className="animate-float flex items-center gap-2 rounded-xl border border-azure/40 bg-card/80 px-3 py-2.5 shadow-xl backdrop-blur-md" style={{ animationDelay: '2.1s' }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy"><Workflow className="h-4 w-4 text-azure" /></span>
            <span className="h-px w-5 bg-azure/50" />
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy"><Zap className="h-4 w-4 text-lime" /></span>
            <span className="h-px w-5 bg-azure/50" />
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy"><ShieldCheck className="h-4 w-4 text-ember" /></span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
