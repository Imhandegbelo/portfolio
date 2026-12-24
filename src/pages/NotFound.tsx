import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="container-page flex min-h-[70svh] flex-col items-start justify-center py-32">
      <p className="font-display text-sm font-medium text-volt-300">404</p>
      <h1 className="mt-3 text-[clamp(2.25rem,7vw,5rem)] font-semibold">
        That page is not in the build.
      </h1>
      <p className="mt-4 max-w-md text-mist-400">
        The route you asked for does not exist. Head back to the homepage and
        pick a case study.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-volt-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-volt-400"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  )
}
