import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '../data/site'
import { Magnetic } from '../hooks/Magnetic'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const year = new Date().getFullYear()

export function Footer() {

  return (
    <footer id="contact" className="relative scroll-mt-24 border-t border-ink-700 bg-ink-900">
      <div className="container-page py-20 md:py-28">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <p className="mb-4 flex items-center gap-2 text-sm font-medium text-signal-400">
              <span className="size-2 animate-pulse-dot rounded-full bg-signal-400" aria-hidden="true" />
              {site.location}
            </p>
            <h2 className="max-w-[16ch] text-[clamp(2.25rem,6vw,4.75rem)] leading-[0.98] font-semibold">
              Have a project that needs to move fast?
            </h2>
          </div>

          <Magnetic strength={0.2} data-reveal>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 rounded-full border border-ink-600 bg-ink-850 px-6 py-4 text-base font-medium text-mist-100 transition-colors duration-300 hover:border-volt-500 hover:text-white md:px-8 md:py-5 md:text-lg"
            >
              <Mail className="size-5 text-volt-400" aria-hidden="true" />
              {site.email}
              <ArrowUpRight
                className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </div>

        <div
          data-reveal
          data-reveal-delay="0.1"
          className="mt-16 flex flex-col gap-8 border-t border-ink-700 pt-8 md:flex-row md:items-center md:justify-between"
        >
          <nav aria-label="Social links" className="flex flex-wrap items-center gap-3">
            {[
              { label: 'GitHub', href: site.links.github, Icon: GithubIcon },
              { label: 'LinkedIn', href: site.links.linkedin, Icon: LinkedinIcon },
              { label: 'Email', href: `mailto:${site.email}`, Icon: Mail },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-ink-700 px-4 py-2 text-sm font-medium text-mist-400 transition-colors duration-300 hover:border-ink-500 hover:text-mist-50"
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>

          <p className="text-sm text-mist-500">
            © {year} {site.name}. React · TypeScript · Tailwind · GSAP.
          </p>
        </div>
      </div>
    </footer>
  )
}
