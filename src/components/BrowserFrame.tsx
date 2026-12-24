type BrowserFrameProps = {
  src: string
  alt: string
  /** Fake address-bar text. */
  label: string
  className?: string
}

/** Screenshot presented inside a lightweight browser chrome. */
export function BrowserFrame({ src, alt, label, className }: BrowserFrameProps) {
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-ink-700 bg-ink-850 shadow-[0_50px_90px_-50px_rgb(0_0_0/0.95)] ${className ?? ''}`}
    >
      <figcaption className="flex items-center gap-3 border-b border-ink-700 bg-ink-900 px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-ink-600" />
          <span className="size-2.5 rounded-full bg-ink-600" />
          <span className="size-2.5 rounded-full bg-ink-600" />
        </span>
        <span className="truncate rounded-md bg-ink-850 px-3 py-1 text-xs text-mist-500">
          {label}
        </span>
      </figcaption>
      <img
        src={src}
        alt={alt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
      />
    </figure>
  )
}
