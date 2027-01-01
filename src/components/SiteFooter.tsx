import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Mail } from 'lucide-react'
import Logo from '@/components/Logo'
import { CONTACT_EMAIL, navItems, services } from '@/data/site'

export default function SiteFooter() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1.2fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            {t('أتمتة بالذكاء الاصطناعي ومنصات SaaS وتكاملات آمنة، بنموذج جاهز خلال سبعة أيام.')}
          </p>
          <a href={'mailto:' + CONTACT_EMAIL} className="mt-6 inline-flex items-center gap-2 text-sm transition-colors hover:text-primary">
            <Mail className="h-4 w-4" />
            <span dir="ltr">{CONTACT_EMAIL}</span>
          </a>
        </div>
        <div>
          <h3 className="text-sm font-bold text-lime">{t('الصفحات')}</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {navItems.map((n) => (
              <li key={n.to}><Link to={n.to} className="transition-colors hover:text-primary">{t(n.label)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-lime">{t('الخدمات')}</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s.id}><Link to={'/services/' + s.id} className="transition-colors hover:text-primary">{t(s.title)}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {t("Neuro Solutions.")} {t('جميع الحقوق محفوظة.')}{' · '}
        <Link to="/admin/login" className="transition-colors hover:text-primary">{t('دخول المدير')}</Link>
      </div>
    </footer>
  )
}
