import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

type MagneticProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  /** How strongly the element is pulled toward the cursor (0–1). */
  strength?: number
}

/**
 * Wraps any interactive element (link, button, card) and pulls it toward the
 * cursor with a springy GSAP quickTo. Returns to rest on pointer leave.
 */
export function Magnetic({ children, strength = 0.3, className, ...rest }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      xTo((event.clientX - rect.left - rect.width / 2) * strength)
      yTo((event.clientY - rect.top - rect.height / 2) * strength)
    }

    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)

    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.set(el, { x: 0, y: 0 })
    }
  }, [strength])

  return (
    <div ref={ref} className={`will-change-transform ${className ?? ''}`} {...rest}>
      {children}
    </div>
  )
}
