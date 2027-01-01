import { useId } from 'react'
import { useTranslation } from 'react-i18next'

/** Corporate mark: faceted hexagon + neural "N" with four nodes, over a spaced wordmark. */
export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={id} x1="6" y1="2" x2="34" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'hsl(var(--azure))' }} />
          <stop offset="1" style={{ stopColor: 'hsl(var(--primary))' }} />
        </linearGradient>
      </defs>
      <path d="M20 1.8 36.5 11v18L20 38.2 3.5 29V11L20 1.8Z" fill={`url(#${id})`} />
      <path d="M20 1.8 36.5 11 20 20.2 3.5 11 20 1.8Z" fill="#fff" fillOpacity="0.14" />
      <path d="M13.5 28V12l13 16V12" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="13.5" cy="12" r="2.6" fill="#fff" />
      <circle cx="26.5" cy="12" r="2.6" fill="#fff" />
      <circle cx="13.5" cy="28" r="2.6" fill="#fff" />
      <circle cx="26.5" cy="28" r="2.6" fill="#fff" />
    </svg>
  )
}

export default function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  return (
    <span className="inline-flex items-center gap-3" dir="ltr">
      <LogoMark className={compact ? 'h-8 w-8' : 'h-10 w-10'} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.15rem] font-black uppercase tracking-[0.2em] text-foreground">{t('Neuro')}</span>
        <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.46em] text-primary">{t('Solutions')}</span>
      </span>
    </span>
  )
}
