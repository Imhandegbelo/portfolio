import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

type GlowCardProps = {
  children: ReactNode
  className?: string
}

/**
 * Card with a cursor-tracking radial glow. The glow is driven by CSS custom
 * properties, so pointer moves only trigger a paint — no layout, no re-render.
 */
export function GlowCard({ children, className }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--glow-x', `${event.clientX - rect.left}px`)
    el.style.setProperty('--glow-y', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`group relative isolate overflow-hidden ${className ?? ''}`}
      style={
        {
          // Fallback position until the first pointer move.
          '--glow-x': '50%',
          '--glow-y': '0%',
        } as CSSProperties
      }
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(340px circle at var(--glow-x) var(--glow-y), rgb(59 109 251 / 0.16), transparent 65%)',
        }}
      />
      {children}
    </div>
  )
}
