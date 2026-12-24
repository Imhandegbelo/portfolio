import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { site } from '../data/site'
import { Magnetic } from '../hooks/Magnetic'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Cinematic entrance: masked line-by-line reveal of the name, then role,
 * copy, CTAs and meta. All instances live in a gsap.context and are reverted
 * on unmount (including StrictMode's double mount).
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })

      timeline
        .from('[data-hero-glow]', { opacity: 0, scale: 1.35, duration: 1.6, ease: 'power2.out' }, 0)
        .from(
          '[data-hero-line]',
          { yPercent: 115, duration: 1.15, stagger: 0.12, willChange: 'transform' },
          0.15,
        )
        .from('[data-hero-rule]', { scaleX: 0, duration: 0.9, ease: 'power3.inOut' }, '-=0.7')
        .from('[data-hero-role]', { opacity: 0, y: 22, duration: 0.7 }, '-=0.7')
        .from('[data-hero-copy]', { opacity: 0, y: 22, duration: 0.7 }, '-=0.55')
        .from('[data-hero-cta] > *', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, '-=0.45')
        .from('[data-hero-meta]', { opacity: 0, duration: 0.8 }, '-=0.4')

      // Slow ambient drift keeps the backdrop alive without touching layout.
      gsap.to('[data-hero-glow]', {
        yPercent: -10,
        xPercent: 4,
        duration: 9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const lines = ['George', 'Imhandegbelo']

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 md:pt-32"
    >
      {/* Backdrop: architectural grid, accent glow, film grain. */}
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0 -z-20" />
      <div
        aria-hidden="true"
        data-hero-glow
        className="pointer-events-none absolute inset-x-0 -top-48 mx-auto -z-10 h-[70vh] w-[120vw] max-w-[1100px] rounded-full bg-[radial-gradient(circle,rgb(59_109_251/0.30),transparent_62%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
      />

      <div className="container-page">
        <h1 className="text-[clamp(2.25rem,11.5vw,10rem)] leading-[0.88] font-semibold tracking-[-0.045em]">
          <span className="sr-only">{`${site.name} — ${site.role}`}</span>
          {lines.map((line, index) => (
            <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
              <span
                data-hero-line
                className={`block will-change-transform ${index === 1 ? 'text-gradient-volt' : 'text-mist-50'}`}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div
          data-hero-rule
          aria-hidden="true"
          className="mt-7 h-px w-full max-w-3xl origin-left bg-gradient-to-r from-volt-500 via-ink-500 to-transparent"
        />

        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p
              data-hero-role
              className="font-display text-lg font-medium text-volt-300 md:text-2xl"
            >
              {site.role}
            </p>
            <p data-hero-copy className="mt-4 text-base leading-relaxed text-mist-400 md:text-lg">
              {site.summary} Currently shipping production React and Next.js
              interfaces for agencies and product teams.
            </p>

            <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.25}>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-volt-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-12px_rgb(59_109_251/0.8)] transition-colors duration-300 hover:bg-volt-400 md:text-base"
                >
                  View Work
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-7 py-3.5 text-sm font-semibold text-mist-100 transition-colors duration-300 hover:border-mist-400 hover:text-white md:text-base"
                >
                  Contact
                </a>
              </Magnetic>
            </div>
          </div>

          <div data-hero-meta className="flex items-center gap-6 text-sm text-mist-500">
            <span className="flex items-center gap-2">
              <span
                className="size-2 animate-pulse-dot rounded-full bg-signal-400"
                aria-hidden="true"
              />
              Available for contracts
            </span>
            <a href="#stats" className="hidden items-center gap-1.5 hover:text-mist-300 md:flex">
              Scroll
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
