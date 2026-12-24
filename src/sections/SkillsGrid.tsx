import {
  Atom,
  Braces,
  Crosshair,
  GitBranch,
  Layers,
  Server,
  Sparkles,
  Terminal,
  TestTube,
  Wind,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { GlowCard } from '../hooks/GlowCard'

type Skill = { name: string; note: string; Icon: LucideIcon }

const skills: Skill[] = [
  { name: 'React', note: 'Hooks, suspense, compound components', Icon: Atom },
  { name: 'Next.js', note: 'App router, SSG, route splitting', Icon: Layers },
  { name: 'TypeScript', note: 'Strict mode, generics, safe APIs', Icon: Braces },
  { name: 'Redux Toolkit', note: 'Selectors, slices, async flows', Icon: Workflow },
  { name: 'Tailwind CSS', note: 'Design tokens, responsive systems', Icon: Wind },
  { name: 'Node.js', note: 'Tooling, APIs, build pipelines', Icon: Server },
  { name: 'Express', note: 'REST endpoints, middleware', Icon: Terminal },
  { name: 'GSAP', note: 'ScrollTrigger, timelines, morphs', Icon: Sparkles },
  { name: 'Git', note: 'Trunk flow, reviews, releases', Icon: GitBranch },
  { name: 'Vitest', note: 'Unit tests, reducers, selectors', Icon: TestTube },
  { name: 'Cypress', note: 'End-to-end critical paths', Icon: Crosshair },
]

const marqueeItems = [
  'React',
  'Next.js',
  'TypeScript',
  'Redux Toolkit',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'GSAP',
  'Vitest',
  'Cypress',
  'Git',
]

export function SkillsGrid() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 data-reveal className="max-w-[14ch] text-[clamp(1.9rem,4.5vw,3.5rem)] font-semibold">
            The stack I ship with
          </h2>
          <p data-reveal data-reveal-delay="0.08" className="max-w-md text-mist-400">
            Chosen for measurable outcomes: smaller bundles, faster interactions,
            fewer regressions. Every tool here is one I have used in production.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {skills.map(({ name, note, Icon }, index) => (
            <li key={name} data-reveal data-reveal-delay={`${(index % 4) * 0.06}`}>
              <GlowCard className="h-full rounded-2xl border border-ink-700 bg-ink-900/60 p-4 transition-colors duration-300 hover:border-ink-500 sm:p-5">
                <div className="relative">
                  <Icon
                    className="size-5 text-mist-500 transition-colors duration-300 group-hover:text-volt-300 sm:size-6"
                    aria-hidden="true"
                  />
                  <h3 className="mt-6 font-display text-base font-medium text-mist-50 sm:mt-8 sm:text-lg">
                    {name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-snug text-mist-600 sm:text-sm">{note}</p>
                </div>
              </GlowCard>
            </li>
          ))}
        </ul>
      </div>

      {/* Infinite tech strip — pure CSS, paused on hover. */}
      <div className="relative mt-16 overflow-hidden border-y border-ink-700 bg-ink-900/60 py-4 md:mt-24">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {marqueeItems.map((item) => (
                <li
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 px-8 font-display text-sm font-medium tracking-wide text-mist-500 uppercase sm:text-base"
                >
                  {item}
                  <span className="size-1.5 rounded-full bg-volt-500" aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
