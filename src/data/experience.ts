/**
 * Experience timeline data — PLACEHOLDER.
 * Replace company titles, dates and bullets with the exact CV entries.
 * The four companies and the highlighted metrics come from the CV.
 */

export type ExperienceItem = {
  id: string
  role: string
  company: string
  period: string
  location: string
  summary: string
  /** Achievements pulled straight from the CV metrics. */
  highlights: string[]
  tech: string[]
}

export const experience: ExperienceItem[] = [
   {
    id: 'budeshi',
    role: 'Web Developer',
    company: 'Budeshi',
    period: '2025 — 2025',
    location: 'On-site',
    summary:
      'Frontend delivery for a public procurement transparency platform.',
    highlights: [
      'Rebuilt the procurement data tables for keyboard and screen-reader access, improving accessibility scores by 23%',
      'Reduced initial page load from 3.5s to under 1s on throttled connections',
    ],
    tech: ['React', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'smarthive',
    role: 'Frontend Engineer',
    company: 'SmartHive Tech',
    period: '2024 — Present',
    location: 'Remote',
    summary:
      'Own the frontend of a cooperative savings platform, from component architecture to release.',
    highlights: [
      'Rebuilt the transaction flow, lifting mobile completion and driving 30% more engagement from mobile users',
      'Cut interaction latency to under 100ms through selector-based state and memoised rendering',
    ],
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Vitest'],
  },
  {
    id: 'springcore',
    role: 'MERN Developer',
    company: 'Springcore Africa',
    period: '2023 — 2024',
    location: 'Hybrid',
    summary:
      'Delivered both the marketing site and the customer portal across the stack.',
    highlights: [
      'Improved page load times from 3.5s to under 1s with code splitting and static generation',
      'Improved accessibility scores by 23% through semantic markup and keyboard-first flows',
    ],
    tech: ['Next.js', 'Node.js', 'Express', 'GSAP'],
  },
  {
    id: 'oracleous',
    role: 'Frontend Developer',
    company: 'Oracleous',
    period: '2022 — 2023',
    location: 'Remote',
    summary:
      'Built data-heavy dashboards for operations teams on a React + TypeScript stack.',
    highlights: [
      'Shipped a responsive dashboard grid that produced 30% more engagement from mobile users',
      'Introduced Vitest and Cypress coverage around critical reporting flows',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Cypress'],
  },
]
