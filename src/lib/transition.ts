import { gsap, prefersReducedMotion } from './gsap'

const OVERLAY_ID = 'page-transition'

type Navigate = (to: string) => void

const getOverlay = (): HTMLElement | null => document.getElementById(OVERLAY_ID)

/**
 * Plays the exit half of the page transition (panel wipes up over the viewport),
 * then hands over to the router. The Enter half is played by <PageShell/> once
 * the new route has mounted — tracked via the overlay's `data-state`.
 */
export function navigateWithTransition(to: string, navigate: Navigate): void {
  const overlay = getOverlay()

  if (!overlay || prefersReducedMotion()) {
    navigate(to)
    return
  }

  // If the exit is already running, don't stack a second navigation.
  if (overlay.dataset.state === 'covering') return

  overlay.dataset.state = 'covering'

  // Interrupting a running enter animation is safe: the panel simply travels
  // from wherever it currently is back to the covered position.
  gsap.killTweensOf(overlay)

  gsap
    .timeline({ onComplete: () => navigate(to) })
    .set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
    .to(overlay, { yPercent: 0, duration: 0.5, ease: 'power4.inOut' })
}

/**
 * Plays the enter half: the covering panel continues upward, revealing the new
 * page. Safe to call on every route change (including StrictMode's double mount).
 */
export function playEnterTransition(): void {
  const overlay = getOverlay()
  if (!overlay) return

  if (overlay.dataset.state !== 'covering') {
    // First load / direct URL — park the panel off-screen without cutting an
    // animation that may already be running. The panel starts `visibility:
    // hidden` in the markup, so nothing can flash before this runs.
    if (!gsap.isTweening(overlay)) {
      gsap.set(overlay, { yPercent: 100, visibility: 'visible', pointerEvents: 'none' })
    }
    return
  }

  overlay.dataset.state = 'idle'

  gsap.to(overlay, {
    yPercent: -100,
    duration: 0.6,
    ease: 'power4.inOut',
    onComplete: () => {
      gsap.set(overlay, { yPercent: 100, pointerEvents: 'none' })
    },
  })
}
