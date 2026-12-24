import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, ListChecks, TrendingUp } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { BrowserFrame } from '../components/BrowserFrame'
import { GithubIcon } from '../components/SocialIcons'
import { getProject, getNextProject } from '../data/projects'
import { site } from '../data/site'
import { Magnetic } from '../hooks/Magnetic'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { navigateWithTransition } from '../lib/transition'

/** Cinematic entrance for the case-study header. */
function useProjectIntro(projectId: string | undefined) {
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = headerRef.current
    if (!header || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('[data-project-kicker]', { opacity: 0, y: 16, duration: 0.55 })
        .from('[data-project-title]', { opacity: 0, y: 40, duration: 0.9 }, '-=0.3')
        .from('[data-project-meta]', { opacity: 0, y: 24, duration: 0.7, stagger: 0.08 }, '-=0.5')
        .from('[data-project-actions] > *', { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 }, '-=0.45')
    }, header)

    return () => ctx.revert()
  }, [projectId])

  return headerRef
}

export function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = getProject(id)

  const headerRef = useProjectIntro(id)

  useEffect(() => {
    if (project) document.title = `${project.title} — Case Study · ${site.name}`
  }, [project])

  if (!project) return <Navigate to="/" replace />

  const next = getNextProject(project.id)

  return (
    <article>
      {/* ---------------------------------------------------------------- hero */}
      <header
        ref={headerRef}
        className="relative isolate overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 -z-10 h-[55vh] w-[90vw] max-w-[900px] rounded-full bg-[radial-gradient(circle,rgb(59_109_251/0.22),transparent_65%)] blur-3xl"
        />

        <div className="container-page">
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault()
              navigateWithTransition('/', navigate)
            }}
            data-project-kicker
            className="inline-flex items-center gap-2 text-sm font-medium text-mist-400 transition-colors duration-200 hover:text-mist-50"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Home
          </Link>

          <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1
                data-project-title
                className="text-[clamp(2.5rem,9vw,7rem)] leading-[0.92] font-semibold tracking-[-0.04em]"
              >
                {project.title}
              </h1>
              <p data-project-meta className="mt-5 text-lg text-volt-300 md:text-xl">
                {project.role}
              </p>
              <p data-project-meta className="mt-4 max-w-2xl text-mist-400 md:text-lg">
                {project.description}
              </p>
            </div>

            <div data-project-actions className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-volt-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-volt-400"
                >
                  Live site
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-6 py-3 text-sm font-semibold text-mist-100 transition-colors duration-300 hover:border-mist-400 hover:text-white"
                >
                  <GithubIcon className="size-4" />
                  Source
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Stack */}
          <ul
            data-project-meta
            className="mt-10 flex flex-wrap gap-2 border-t border-ink-700 pt-6"
            aria-label="Tech stack"
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-ink-700 bg-ink-850 px-4 py-1.5 text-sm font-medium text-mist-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* ------------------------------------------------------------- visuals */}
      <div className="container-page">
        <div data-reveal>
          <BrowserFrame
            src={project.image}
            alt={`${project.title} primary interface`}
            label={`${project.id}.example.com`}
          />
        </div>
      </div>

      {/* -------------------------------------------------- challenge/solution */}
      <section className="container-page scroll-mt-24 py-16 md:py-24">
        <div className="grid gap-10 md:gap-14 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="flex items-center gap-3 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold">
              <span aria-hidden="true" className="h-px w-8 bg-volt-500" />
              The Challenge
            </h2>
            <p className="mt-6 text-mist-300 leading-relaxed md:text-lg">
              {project.challenge}
            </p>
          </div>

          <div data-reveal data-reveal-delay="0.1">
            <h2 className="flex items-center gap-3 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold">
              <span aria-hidden="true" className="h-px w-8 bg-signal-400" />
              The Solution
            </h2>
            <p className="mt-6 text-mist-300 leading-relaxed md:text-lg">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- features */}
      <section className="border-y border-ink-700 bg-ink-900/50">
        <div className="container-page scroll-mt-24 py-16 md:py-24">
          <h2
            data-reveal
            className="flex items-center gap-3 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold"
          >
            <ListChecks className="size-6 text-volt-400" aria-hidden="true" />
            Key Features
          </h2>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
            {project.features.map((feature, index) => (
              <li
                key={feature}
                data-reveal
                data-reveal-delay={`${(index % 2) * 0.08}`}
                className="flex gap-4 rounded-2xl border border-ink-700 bg-ink-850 p-5 md:p-6"
              >
                <span className="font-display text-sm font-semibold text-volt-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-sm leading-relaxed text-mist-300 md:text-[0.95rem]">
                  {feature}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* -------------------------------------------------------------- results */}
      <section className="container-page scroll-mt-24 py-16 md:py-24">
        <h2 data-reveal className="flex items-center gap-3 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold">
          <TrendingUp className="size-6 text-signal-400" aria-hidden="true" />
          Results
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {project.results.map((result, index) => (
            <li
              key={result}
              data-reveal
              data-reveal-delay={`${index * 0.08}`}
              className="rounded-2xl border border-ink-700 bg-gradient-to-b from-ink-850 to-ink-900 p-6 md:p-7"
            >
              <span
                aria-hidden="true"
                className="mb-5 block h-px w-full bg-gradient-to-r from-signal-400/70 to-transparent"
              />
              <p className="font-display text-lg leading-snug font-medium text-mist-50 md:text-xl">
                {result}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* -------------------------------------------------------------- gallery */}
      <section className="container-page pb-16 md:pb-24">
        <h2 data-reveal className="flex items-center gap-3 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold">
          <Layers className="size-6 text-volt-400" aria-hidden="true" />
          Interface
        </h2>

        <div data-reveal className="mt-10">
          <BrowserFrame
            src={project.galleryImage}
            alt={`${project.title} secondary interface view`}
            label={`${project.id}.example.com/detail`}
            className="mx-auto max-w-5xl"
          />
        </div>
      </section>

      {/* ------------------------------------------------------ project pager */}
      <nav
        aria-label="Project navigation"
        className="border-t border-ink-700 bg-ink-900/60"
      >
        <div className="container-page flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-16">
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault()
              navigateWithTransition('/', navigate)
            }}
            className="group inline-flex items-center gap-2 font-display text-lg font-medium text-mist-300 transition-colors duration-300 hover:text-mist-50 md:text-xl"
          >
            <ArrowLeft
              className="size-5 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to Home
          </Link>

          <Magnetic strength={0.15}>
            <Link
              to={`/projects/${next.id}`}
              onClick={(event) => {
                event.preventDefault()
                navigateWithTransition(`/projects/${next.id}`, navigate)
              }}
              className="group flex items-center gap-4 rounded-2xl border border-ink-700 bg-ink-850 px-6 py-4 transition-colors duration-300 hover:border-volt-500"
            >
              <span className="text-right">
                <span className="block text-xs font-medium tracking-wide text-mist-500 uppercase">
                  Next project
                </span>
                <span className="block font-display text-lg font-semibold text-mist-50 md:text-xl">
                  {next.title}
                </span>
              </span>
              <ArrowRight
                className="size-5 shrink-0 text-volt-400 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Magnetic>
        </div>
      </nav>
    </article>
  )
}
