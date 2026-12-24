import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { PageShell } from './components/PageShell'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProjectDetail } from './pages/ProjectDetail'

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      {/* Page-transition panel: hidden until GSAP parks it off-screen (an inline
          transform would be double-counted by GSAP's yPercent), wiped over the
          viewport on navigation, then lifted by <PageShell/> on the next route. */}
      <div
        id="page-transition"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-100 bg-ink-950"
        style={{ visibility: 'hidden' }}
      />

      <Routes>
        <Route element={<PageShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
