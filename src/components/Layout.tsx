import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import SiteFooter from '@/components/SiteFooter'
import { detectLanguage } from '@/lib/geoLang'
import { ScrollProgress } from '@/components/MotionGraphics'

// The chat assistant loads after the page is shown, so it never slows the first paint.
const ChatWidget = lazy(() => import('@/components/ChatWidget'))

export default function Layout({ children }: { children: ReactNode }) {
  useEffect(() => { void detectLanguage() }, [])
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>{children}</main>
      <SiteFooter />
      <Suspense fallback={null}><ChatWidget /></Suspense>
    </div>
  )
}
