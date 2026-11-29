import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import EnvelopeIntro from './components/EnvelopeIntro'
import Footer from './components/Footer'
import Nav from './components/Nav'
import { event } from './content'
import { ROUTES } from './routes'

function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const route = ROUTES.find((r) => r.path === pathname)
    document.title = `${route?.title ?? '페이지'} · The ${event.team} Awards 2026`
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <EnvelopeIntro />
      <RouteEffects />
      <Nav />
      <main>
        <Routes>
          {ROUTES.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<div className="status">페이지를 찾을 수 없습니다.</div>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
