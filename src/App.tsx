import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { getDesign } from './designs/registry'
import { DesignProvider, useActiveDesign } from './lib/design'
import { SiteProvider } from './lib/site'
import { ThemeProvider } from './lib/theme'
import { LoadingScreen } from './components/LoadingScreen'

function ScrollManager() {
  const location = useLocation()
  const { activeDesign } = useActiveDesign()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const id = decodeURIComponent(location.hash.slice(1))
    let frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash, location.search, activeDesign])

  return null
}

function AppShell() {
  const { activeDesign, ready } = useActiveDesign()
  const { Layout, Home, Projects, NotFound } = getDesign(activeDesign)

  if (!ready) {
    return <LoadingScreen />
  }

  return (
    <>
      <ScrollManager />
      <Routes key={activeDesign}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projets" element={<Projects />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <DesignProvider>
          <SiteProvider>
            <AppShell />
            <Analytics />
          </SiteProvider>
        </DesignProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
