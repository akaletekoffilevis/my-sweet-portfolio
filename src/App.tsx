import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { playfulDesign } from './designs/playful'
const { Layout: PlayfulLayout, Home: PlayfulHome, Projects: PlayfulProjects, NotFound: PlayfulNotFound } = playfulDesign
import { SiteProvider, useSite } from './lib/site'
import { ThemeProvider } from './lib/theme'
import { LoadingScreen } from './components/LoadingScreen'

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const id = decodeURIComponent(location.hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash, location.search])

  return null
}

function AppShell() {
  const { ready } = useSite()

  if (!ready) {
    return <LoadingScreen />
  }

  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<PlayfulLayout />}>
          <Route path="/" element={<PlayfulHome />} />
          <Route path="/projets" element={<PlayfulProjects />} />
          <Route path="*" element={<PlayfulNotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <SiteProvider>
          <AppShell />
          <Analytics />
        </SiteProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
