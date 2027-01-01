import { useTranslation } from 'react-i18next'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/ThemeProvider'

export default function ThemeToggle() {
  const { t } = useTranslation()
  const { resolvedTheme, toggleTheme } = useTheme()
  const dark = resolvedTheme === 'dark'
  const label = dark ? t('التبديل إلى الوضع الفاتح') : t('التبديل إلى الوضع الداكن')
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        title={label}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-all duration-200 hover:scale-105 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute end-0 top-full z-50 mt-2 whitespace-nowrap rounded-md bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {label}
      </span>
    </span>
  )
}
