import { Check } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import { experience } from '../data/experience'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Vertical timeline whose rail draws itself as the section scrolls —
 * scrubbed with ScrollTrigger, reverted on unmount.
 */
export function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const rail = railRef.current
    if (!section || !rail || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="container-page scroll-mt-24 py-20 md:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(1.9rem,4.5vw,3.5rem)] font-semibold">Experience</h2>
          <p className="mt-4 max-w-sm text-mist-400">
            Four roles, one pattern: rebuild the frontend, measure the outcome,
            ship it. The numbers below come straight from the work.
          </p>
        </div>

        <ol className="relative">
          {/* Rail — drawn on scroll. */}
          <span
            aria-hidden="true"
            className="absolute top-1 left-[7px] h-full w-px bg-ink-700 md:left-6"
          />
          <span
            ref={railRef}
            aria-hidden="true"
            className="absolute top-1 left-[7px] h-full w-px bg-gradient-to-b from-volt-500 via-volt-400/60 to-transparent md:left-6"
          />

          {experience.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={`${index * 0.05}`}
              className="relative pb-12 pl-8 last:pb-0 md:pb-16 md:pl-20"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-[7px] size-3 -translate-x-1/2 rounded-full border border-volt-400 bg-ink-950 ring-4 ring-ink-950 md:left-6"
              />

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold md:text-2xl">{item.company}</h3>
                <span className="text-sm text-mist-500">{item.period}</span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-volt-300 md:text-base">
                {item.role}
                <span className="text-mist-600"> · {item.location}</span>
              </p>

              <p className="mt-3 max-w-2xl text-mist-400">{item.summary}</p>

              <ul className="mt-4 space-y-2.5">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex max-w-2xl gap-3 text-sm text-mist-300 md:text-[0.95rem]">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-signal-400"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                {item.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-ink-700 bg-ink-850 px-3 py-1 text-xs font-medium text-mist-400"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
