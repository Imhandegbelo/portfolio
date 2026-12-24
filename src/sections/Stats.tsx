import { useLayoutEffect, useRef } from 'react'
import { site } from '../data/site'
import { gsap, prefersReducedMotion } from '../lib/gsap'

type Stat = (typeof site.stats)[number]

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    // Reduced motion / no-JS keeps the final value rendered in the markup.
    if (!el || prefersReducedMotion()) return

    const numberEl = el.querySelector<HTMLElement>('[data-stat-number]')
    if (!numberEl) return

    const ctx = gsap.context(() => {
      const counter = { value: 0 }

      gsap.to(counter, {
        value: stat.value,
        duration: 1.6,
        ease: 'power2.out',
        snap: { value: 1 },
        onUpdate: () => {
          numberEl.textContent = String(Math.round(counter.value))
        },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    }, el)

    return () => ctx.revert()
  }, [stat.value])

  return (
    <div
      ref={ref}
      data-reveal
      className="border-t border-ink-700 pt-5 md:pt-7"
      aria-label={`${stat.prefix}${stat.value}${stat.suffix} — ${stat.label}`}
    >
      <p className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-semibold tracking-tight text-mist-50">
        <span aria-hidden="true">{stat.prefix}</span>
        <span aria-hidden="true" data-stat-number>
          {stat.value}
        </span>
        <span aria-hidden="true" className="text-volt-400">
          {stat.suffix}
        </span>
      </p>
      <p className="mt-3 max-w-[22ch] text-sm leading-snug text-mist-500 md:text-base">
        {stat.label}
      </p>
    </div>
  )
}

/** Metrics band — counts up when scrolled into view. */
export function Stats() {
  return (
    <section id="stats" aria-label="Key results" className="container-page py-16 md:py-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {site.stats.map((stat) => (
          <StatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  )
}
