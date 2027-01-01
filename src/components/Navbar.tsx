import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, Search, X } from 'lucide-react'
import Logo from '@/components/Logo'
import ThemeToggle from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import SiteSearch from '@/components/SiteSearch'
import { navItems } from '@/data/site'
import { LanguageToggle } from "./LanguageToggle"

export default function Navbar() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const isHome = pathname === '/'
  const solid = scrolled || !isHome || menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenu(false) }, [pathname])

  return (
    <header
      className={
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 ' +
        (solid ? 'border-b border-border/60 bg-background/85 backdrop-blur-md' : 'border-b border-transparent bg-transparent')
      }
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link to="/" className="flex items-center gap-2.5" aria-label={t("Neuro Solutions")}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                'rounded-md px-2.5 py-2 text-sm font-medium transition-colors hover:text-primary ' +
                (isActive ? 'text-primary' : 'text-muted-foreground')
              }
            >
              {t(n.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            aria-label={t('بحث')}
          >
            <Search className="h-5 w-5" />
          </button>
          <ThemeToggle />
          <LanguageToggle />

          <Button asChild className="hidden lg:inline-flex">
            <Link to="/contact">{t('احجز استشارة')}</Link>
          </Button>
          <button
            onClick={() => setMenu(!menu)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground xl:hidden"
            aria-label={t('القائمة')}
          >
            {menu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menu && (
        <nav className="border-t border-border/60 bg-background px-5 pb-6 pt-3 xl:hidden">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="block border-b border-border/50 py-3 text-lg font-medium transition-colors hover:text-primary">
              {t(n.label)}
            </Link>
          ))}
          <Button asChild className="mt-5 w-full">
            <Link to="/contact">{t('احجز استشارة')}</Link>
          </Button>
        </nav>
      )}

      <SiteSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
