import { useLayoutEffect, type RefObject } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Reveals every `[data-reveal]` element inside `rootRef` as it enters the
 * viewport. Add `data-reveal-delay="0.15"` for staggered groups.
 *
 * Pass `routeKey` (e.g. the pathname) so the reveals are rebuilt when the
 * routed content changes.
 *
 * All GSAP instances are created inside a gsap.context and reverted on cleanup,
 * so ScrollTriggers never leak between routes. Elements are hidden imperatively
 * in a layout effect (before paint) — no flash of unstyled content, no layout
 * shift, and content stays fully visible if JS or motion is disabled.
 */
export function useScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  start = 'top 85%',
  routeKey?: string,
): void {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]', root)

      elements.forEach((el) => {
        const delay = Number(el.dataset.revealDelay ?? 0)

        gsap.fromTo(
          el,
          { opacity: 0, y: 44, willChange: 'transform, opacity' },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            delay,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start, once: true },
            onComplete: () => gsap.set(el, { willChange: 'auto' }),
          },
        )
      })
    }, root)

    return () => ctx.revert()
  }, [rootRef, start, routeKey])
}
