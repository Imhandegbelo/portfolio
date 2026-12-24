import { Menu, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { site } from '../data/site'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { navigateWithTransition } from '../lib/transition'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const navLinks = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Contact', to: '/#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Solidify the bar once the page leaves the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu open/close animation + scroll lock. Runs on every toggle so
  // the close transition is never cut short by a context revert.
  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    gsap.killTweensOf(panel)
    gsap.killTweensOf('[data-menu-link]')

    if (open) {
      document.body.style.overflow = 'hidden'
      gsap.set(panel, { pointerEvents: 'auto' })
      gsap
        .timeline()
        .to(panel, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' })
        .from(
          '[data-menu-link]',
          { y: 26, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' },
          '-=0.1',
        )
    } else {
      document.body.style.overflow = ''
      gsap.set(panel, { pointerEvents: 'none' })
      if (prefersReducedMotion()) {
        gsap.set(panel, { autoAlpha: 0 })
      } else {
        gsap.to(panel, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' })
      }
    }

    return () => {
      gsap.killTweensOf(panel)
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the menu on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const goTo = (to: string) => {
    setOpen(false)
    const [path, hash] = to.split('#')
    const destination = path || '/'

    // Same-page anchor: scroll instead of routing.
    if (location.pathname === destination) {
      const target = hash ? document.getElementById(hash) : null
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      return
    }

    navigateWithTransition(to, navigate)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-ink-700/70 bg-ink-950/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="container-page flex h-16 items-center justify-between gap-6 md:h-20"
        >
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              goTo('/')
            }}
            className="group flex items-center gap-3"
            aria-label={`${site.name} — home`}
          >
            <span className="flex size-9 items-center justify-center rounded-lg border border-ink-600 bg-ink-850 font-display text-sm font-semibold tracking-tight text-mist-50 transition-colors duration-300 group-hover:border-volt-500 group-hover:text-volt-300">
              GI
            </span>
            <span className="hidden font-display text-sm font-medium tracking-tight text-mist-100 sm:block">
              George Imhandegbelo
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => goTo(link.to)}
                className="rounded-full px-4 py-2 text-sm font-medium text-mist-400 transition-colors duration-200 hover:text-mist-50"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="hidden size-10 items-center justify-center rounded-full text-mist-400 transition-colors duration-200 hover:bg-ink-800 hover:text-mist-50 sm:flex"
            >
              <GithubIcon className="size-4.5" />
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="hidden size-10 items-center justify-center rounded-full text-mist-400 transition-colors duration-200 hover:bg-ink-800 hover:text-mist-50 sm:flex"
            >
              <LinkedinIcon className="size-4.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex size-10 items-center justify-center rounded-full text-mist-100 transition-colors duration-200 hover:bg-ink-800 md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile menu — mounted but hidden until opened. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        className="fixed inset-0 z-40 bg-ink-950/97 backdrop-blur-xl md:hidden"
        style={{ visibility: 'hidden', opacity: 0 }}
      >
        <div className="container-page flex h-full flex-col justify-center gap-2 pb-24">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              data-menu-link
              onClick={() => goTo(link.to)}
              className="border-b border-ink-700 py-5 text-left font-display text-4xl font-semibold tracking-tight text-mist-50"
            >
              {link.label}
            </button>
          ))}
          <a
            data-menu-link
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-volt-500 px-6 py-3 text-sm font-semibold text-white"
          >
            Email me
          </a>
        </div>
      </div>
    </>
  )
}
