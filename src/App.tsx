import { lazy, Suspense } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider } from "./components/ThemeProvider"
import ScrollToTop from "./components/ScrollToTop"
import Index from "./pages/Index"

// Inner pages load on demand so the first visit downloads only the home page.
const Services = lazy(() => import("./pages/Services"))
const About = lazy(() => import("./pages/About"))
const CaseStudies = lazy(() => import("./pages/CaseStudies"))
const Faq = lazy(() => import("./pages/Faq"))
const Contact = lazy(() => import("./pages/Contact"))
const Energy = lazy(() => import("./pages/Energy"))
const Finance = lazy(() => import("./pages/Finance"))
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"))
const SolutionDetail = lazy(() => import("./pages/SolutionDetail"))
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"))
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"))
const NotFound = lazy(() => import("./pages/NotFound"))

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, staleTime: 60_000 } },
})

const PageFallback = () => <div className="min-h-screen bg-background" aria-hidden="true" />

const App = () => (
  <ThemeProvider defaultTheme="dark">
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/energy/:slug" element={<SolutionDetail section="energy" />} />
            <Route path="/finance/:slug" element={<SolutionDetail section="finance" />} />
            <Route path="/about" element={<About />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/energy" element={<Energy />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </ThemeProvider>
)

export default App
