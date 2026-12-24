import { ArrowUpRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { projects, type Project } from '../data/projects'
import { GlowCard } from '../hooks/GlowCard'
import { navigateWithTransition } from '../lib/transition'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const navigate = useNavigate()

  return (
    <li data-reveal data-reveal-delay={`${(index % 2) * 0.1}`}>
      <Link
        to={`/projects/${project.id}`}
        onClick={(event) => {
          event.preventDefault()
          navigateWithTransition(`/projects/${project.id}`, navigate)
        }}
        className="group block h-full"
        aria-label={`Open case study: ${project.title}`}
      >
        <GlowCard className="h-full rounded-3xl border border-ink-700 bg-ink-900/60 transition-colors duration-500 hover:border-ink-500">
          <div className="relative overflow-hidden rounded-[1.4rem] m-2 sm:m-3">
            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent"
            />
            <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1 font-display text-xs font-medium text-mist-300 backdrop-blur">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-col gap-4 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-semibold transition-colors duration-300 group-hover:text-volt-300 md:text-3xl">
                {project.title}
              </h3>
              <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-ink-600 text-mist-400 transition-all duration-300 group-hover:border-volt-500 group-hover:text-volt-300">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </div>

            <p className="text-sm leading-relaxed text-mist-400 md:text-[0.95rem]">
              {project.description}
            </p>

            <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Tech stack">
              {project.techStack.slice(0, 4).map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-ink-700 bg-ink-850 px-3 py-1 text-xs font-medium text-mist-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </GlowCard>
      </Link>
    </li>
  )
}

/** Featured case-study grid. */
export function FeaturedProjects() {
  return (
    <section id="work" className="container-page scroll-mt-24 py-20 md:py-32">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 data-reveal className="max-w-[12ch] text-[clamp(1.9rem,4.5vw,3.5rem)] font-semibold">
          Selected work
        </h2>
        <p data-reveal data-reveal-delay="0.08" className="max-w-md text-mist-400">
          Case studies with the problem, the frontend architecture and the
          numbers that came out the other side.
        </p>
      </div>

      <ul className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </ul>
    </section>
  )
}
