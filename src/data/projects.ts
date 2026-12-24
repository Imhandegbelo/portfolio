/**
 * Project case-study data.
 * ---------------------------------------------------------------------------
 * PLACEHOLDER CONTENT — swap titles, copy, metrics and URLs for the real CV
 * details. Everything on the site maps from this file, so no component edits
 * are needed when the real projects land.
 */

export type Project = {
  id: string
  title: string
  /** George's contribution on the project. */
  role: string
  /** One-liner used on cards and meta descriptions. */
  description: string
  challenge: string
  solution: string
  features: string[]
  results: string[]
  techStack: string[]
  /** Placeholder screenshot — replace with real captures (1200×750). */
  image: string
  /** Secondary visual used in the case-study gallery. */
  galleryImage: string
  liveUrl: string
  githubUrl: string
}

export const projects: Project[] = [
  {
    id: 'budeshi',
    title: 'Budeshi',
    role: 'Frontend Engineer',
    description:
      'Public procurement platform surfacing government spending data in a fast, searchable interface.',
    challenge:
      'Procurement records were delivered as multi-megabyte spreadsheets and raw JSON, which made the platform unusable on mobile connections and impossible to navigate with a screen reader.',
    solution:
      'Rebuilt the data layer around virtualised tables and URL-driven filters in React + TypeScript, moved filtering into Redux Toolkit so state survives deep links, and shipped a responsive layout that keeps the primary search action above the fold on every breakpoint.',
    features: [
      'Virtualised data table rendering 50k+ procurement rows without frame drops',
      'URL-synced filter state so any result view can be shared or bookmarked',
      'Keyboard-navigable table with proper ARIA grid semantics',
      'Route-level code splitting keeping the initial bundle under 120 kB gzipped',
      'Skeleton-first loading states that prevent cumulative layout shift',
    ],
    results: [
      'Page load time cut from 3.5s to under 1s',
      'Accessibility score improved by 23%',
      'Zero layout shift on first render (CLS 0.00)',
    ],
    techStack: ['React', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Vitest'],
    image: '/images/projects/budeshi.svg',
    galleryImage: '/images/projects/budeshi-2.svg',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'oracleous',
    title: 'Oracleous',
    role: 'Frontend Developer',
    description:
      'Analytics dashboard translating dense operational data into clear, real-time decisions.',
    challenge:
      'The existing dashboard re-fetched and re-rendered the entire data set on every interaction, so analysts waited seconds for each click and abandoned the tool during peak hours.',
    solution:
      'Architected a memoised component tree with selector-based Redux Toolkit state, debounced websocket updates into batched renders, and designed a responsive dashboard grid that collapses from four columns to a single scrollable column on mobile.',
    features: [
      'Granular memoisation cutting unnecessary re-renders by an order of magnitude',
      'Batched realtime updates from websocket streams into a single paint',
      'Responsive chart grid with touch-friendly controls at 320px and up',
      'Dark, high-contrast theme meeting WCAG AA contrast ratios',
      'Cypress end-to-end suite covering the core reporting flows',
    ],
    results: [
      'Interaction latency reduced from ~800ms to under 100ms',
      '30% more engagement from mobile users via responsive design',
      'Core Web Vitals passing on all tested routes',
    ],
    techStack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Cypress'],
    image: '/images/projects/oracleous.svg',
    galleryImage: '/images/projects/oracleous-2.svg',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'springcore',
    title: 'Springcore Africa',
    role: 'MERN Developer',
    description:
      'Service-booking product with a GSAP-driven marketing site and a lean customer portal.',
    challenge:
      'The brand site and the booking portal shared one bloated bundle, and the marketing pages had no motion language — leaving the product feeling static and slow to load on 3G connections.',
    solution:
      'Split the codebase into marketing and application bundles, rebuilt the site on Next.js with static generation, and used GSAP ScrollTrigger timelines for cinematic reveals that only run when content enters the viewport.',
    features: [
      'ScrollTrigger-driven section reveals with full cleanup on unmount',
      'Statically generated marketing pages with a sub-second TTFB',
      'Optimistic UI on booking forms backed by an Express API',
      'Image pipeline with responsive srcsets and lazy decoding',
      'Focus-trapped modal flows tested with keyboard-only navigation',
    ],
    results: [
      'Largest Contentful Paint reduced to under 1s on mobile',
      '23% accessibility score improvement after the rebuild',
      'Bounce rate down on the landing page after the performance work',
    ],
    techStack: ['Next.js', 'React', 'Node.js', 'Express', 'GSAP', 'Tailwind CSS'],
    image: '/images/projects/springcore.svg',
    galleryImage: '/images/projects/springcore-2.svg',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'smarthive',
    title: 'SmartHive Tech',
    role: 'Frontend Engineer',
    description:
      'Fintech interface for cooperative savings — transaction flows built for trust and speed.',
    challenge:
      'Members were abandoning mid-transaction because the multi-step flow lost state on refresh, gave no feedback on slow networks, and broke badly on smaller Android devices.',
    solution:
      'Modelled the flow as a typed state machine in Redux Toolkit with persistence, added per-step validation and inline error states, and engineered a mobile-first layout that keeps balance and actions visible without scrolling at 320px.',
    features: [
      'Persisted multi-step transaction flow that survives refresh and back-navigation',
      'Optimistic updates with rollback on API failure',
      'Mobile-first layout verified at 320, 768, 1024 and 1440px',
      'Reusable component library documented in Storybook-style docs',
      'Unit tests with Vitest covering reducers, selectors and form logic',
    ],
    results: [
      'Transaction completion rate up after the flow rebuild',
      '30% more engagement from mobile users',
      'Sub-second interaction response across core flows',
    ],
    techStack: ['React', 'TypeScript', 'Redux Toolkit', 'Vitest', 'Tailwind CSS'],
    image: '/images/projects/smarthive.svg',
    galleryImage: '/images/projects/smarthive-2.svg',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/',
  },
]

/** Case-study route helper: `/projects/:id`. */
export function getProject(id: string | undefined): Project | undefined {
  return projects.find((project) => project.id === id)
}

/** Next project in the rotation, wrapping around the end of the list. */
export function getNextProject(id: string | undefined): Project {
  const index = projects.findIndex((project) => project.id === id)
  return projects[(index + 1) % projects.length]
}
