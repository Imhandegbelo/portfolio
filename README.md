# George Imhandegbelo — Portfolio

A cinematic, dark-first portfolio built to demonstrate high-end frontend craft:
GSAP-driven motion, strict TypeScript, Tailwind CSS and a performance budget
that keeps the main bundle tiny.

## Stack

| Concern      | Choice                                        |
| ------------ | --------------------------------------------- |
| Framework    | React 19 + Vite (SPA)                         |
| Language     | TypeScript, `strict: true`                    |
| Styling      | Tailwind CSS v4 (`@theme` tokens)             |
| Animation    | GSAP 3 + ScrollTrigger                        |
| Routing      | React Router v7 (layout route + transitions)  |
| Icons        | Lucide React (+ inline brand marks)           |
| Fonts        | Self-hosted Inter & Space Grotesk (Fontsource)|

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run preview    # serve the production build on :4173
npm run lint       # oxlint
```

### Verification scripts

```bash
npm run preview &          # start the server first
npm run test:ui            # 20 behavioural assertions (a11y, reveals, hover, transitions, reduced motion)
npm run shots              # headless-Chrome screenshots at 320/375/768/1440 → %TEMP%/portfolio-shots
npm run placeholders       # regenerate the placeholder project visuals
```

`test:ui` and `shots` use `playwright-core` driving your installed system
Chrome/Edge — no browser download required.

## Where to edit content

| What                              | File                                |
| --------------------------------- | ----------------------------------- |
| Name, role, email, links, metrics | `src/data/site.ts`                  |
| Project case studies              | `src/data/projects.ts`              |
| Roles, dates, achievements        | `src/data/experience.ts`            |
| Skills grid                       | `src/sections/SkillsGrid.tsx`       |
| Palette, fonts, surfaces          | `src/index.css` (`@theme` block)    |

Everything on the site maps from the data files — replacing the placeholder
projects/experience requires no component changes.

## Structure

```
src/
  components/   Navbar, Footer, PageShell (route wrapper), BrowserFrame, SocialIcons
  sections/     Hero, Stats, SkillsGrid, ExperienceTimeline, FeaturedProjects
  pages/        Home, ProjectDetail, NotFound
  hooks/        useScrollReveal, Magnetic, GlowCard
  lib/          gsap (plugin registration), transition (page wipe)
  data/         site, projects, experience
```

## Motion design

- **Hero** — masked line-by-line reveal of the name, then rule, role, copy and
  CTAs on a single staggered timeline.
- **Scroll reveals** — every `[data-reveal]` element animates in once via
  ScrollTrigger; state is set in a layout effect so there is no flash of
  unstyled content and no layout shift.
- **Experience rail** — draws itself with a scrubbed ScrollTrigger.
- **Stats** — count-up on first entry (final values are in the markup, so they
  survive reduced-motion and no-JS).
- **Page transitions** — a fixed panel wipes up over the viewport on navigation
  and lifts away once the next route has mounted.
- **Hover** — magnetic buttons (GSAP `quickTo`) and cursor-tracking card glows
  driven purely by CSS custom properties.
- **Safety** — all animation code lives inside `gsap.context()` and is reverted
  on unmount, `will-change` is released when a reveal completes, and everything
  short-circuits under `prefers-reduced-motion: reduce`.

## Accessibility

Semantic landmarks, a skip link, visible focus outlines, alt text on every
content image, `aria-hidden` decoration, keyboard-dismissable mobile menu
(Esc), high-contrast text on near-black, and full content visibility when
motion is reduced.
