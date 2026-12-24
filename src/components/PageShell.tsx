import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ScrollTrigger } from '../lib/gsap'
import { playEnterTransition } from '../lib/transition'
import { Footer } from './Footer'

/**
 * Route wrapper: owns the enter half of the page transition, scroll position
 * handling for the new route, and the ScrollTrigger reveals for its content.
 * Children unmount/mount per route, so every animation is built fresh and
 * reverted on leave — no leaked triggers between pages.
 */
export function PageShell() {
  const rootRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)
  const { pathname, hash } = useLocation()

  // Reveal every [data-reveal] block as it scrolls into view.
  useScrollReveal(rootRef, 'top 85%', pathname)

  useLayoutEffect(() => {
    // Move the viewport before the transition panel lifts, so the new page is
    // never revealed at the previous scroll offset.
    if (firstRender.current) {
      firstRender.current = false
    } else {
      const html = document.documentElement
      const previous = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'

      const target = hash ? document.querySelector<HTMLElement>(hash) : null
      if (target) target.scrollIntoView({ block: 'start' })
      else window.scrollTo(0, 0)

      html.style.scrollBehavior = previous
    }

    playEnterTransition()

    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return (
    <div ref={rootRef}>
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
