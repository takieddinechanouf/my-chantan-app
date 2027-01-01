import { useTranslation } from 'react-i18next'
import { MotionReveal, MotionItem } from '@/components/MotionReveal'
import Tilt3D from '@/components/Tilt3D'
import { enterpriseCases, fdePhilosophy, founder, FOUNDER_NAME } from '@/data/enterprise'

const accents = ['text-lime', 'text-azure', 'text-neon', 'text-ember']

export function FdePhilosophy() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t(fdePhilosophy.eyebrow)}</p></MotionItem>
          <MotionItem><h2 className="mt-4 max-w-4xl font-display text-3xl font-black leading-[1.2] md:text-6xl">{t(fdePhilosophy.title)}</h2></MotionItem>
          <MotionItem><p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{t(fdePhilosophy.intro)}</p></MotionItem>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {fdePhilosophy.pillars.map((p, i) => (
              <MotionItem key={p.title} className="h-full">
                <Tilt3D amount={5} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-primary/60 md:p-8">
                    <div aria-hidden="true" className="absolute -end-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-50" />
                    <span className={'relative font-display text-7xl font-black leading-none ' + accents[i]} style={{ transform: 'translateZ(40px)' }}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="relative mt-6 font-display text-xl font-extrabold md:text-2xl">{t(p.title)}</h3>
                    <p className="relative mt-3 text-sm leading-7 text-muted-foreground md:text-base">{t(p.text)}</p>
                    <p className="relative mt-5 border-s-2 border-primary ps-3 text-xs font-bold text-foreground">{t(p.spec)}</p>
                  </div>
                </Tilt3D>
              </MotionItem>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}

export function EnterpriseUseCases() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t(enterpriseCases.eyebrow)}</p></MotionItem>
          <MotionItem><h2 className="mt-3 max-w-3xl font-display text-3xl font-black md:text-6xl">{t(enterpriseCases.title)}</h2></MotionItem>
          <div className="mt-12 border-t border-border">
            {enterpriseCases.items.map((c, i) => (
              <MotionItem key={c.title}>
                <div className="group relative grid gap-4 border-b border-border py-10 transition-all duration-500 hover:ps-4 md:grid-cols-[6rem_1fr_1.4fr] md:gap-10">
                  <div aria-hidden="true" className="absolute inset-0 -z-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 rtl:bg-gradient-to-l" />
                  <span className={'relative font-display text-5xl font-black md:text-6xl ' + accents[i]}>{String(i + 1).padStart(2, '0')}</span>
                  <div className="relative">
                    <h3 className="font-display text-xl font-extrabold md:text-2xl">{t(c.title)}</h3>
                    <ul dir="ltr" className="mt-4 flex flex-wrap gap-2">
                      {c.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border">{t(tag)}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="relative text-sm leading-7 text-muted-foreground md:text-base md:leading-8">{t(c.text)}</p>
                </div>
              </MotionItem>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}

export function FounderProfile() {
  const { t } = useTranslation()
  return (
    <section className="py-16 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <MotionReveal>
          <MotionItem><p className="text-sm font-bold text-lime">{t(founder.eyebrow)}</p></MotionItem>
          <MotionItem>
            <div className="relative mt-6 border-s-4 border-primary ps-6 md:ps-10">
              <span aria-hidden="true" className="pointer-events-none absolute -top-10 end-0 font-display text-[9rem] font-black leading-none text-transparent md:text-[14rem]" style={{ WebkitTextStroke: '1px hsl(var(--foreground) / 0.12)' }}>{t("FDE")}</span>
              {FOUNDER_NAME && <p className="font-display text-3xl font-black md:text-5xl">{FOUNDER_NAME}</p>}
              <p className={'relative font-display font-extrabold text-primary ' + (FOUNDER_NAME ? 'mt-2 text-lg md:text-2xl' : 'text-3xl md:text-5xl')}>{t(founder.title)}</p>
              <p className="relative mt-6 max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">{t(founder.bio)}</p>
            </div>
          </MotionItem>
        </MotionReveal>
      </div>
    </section>
  )
}
