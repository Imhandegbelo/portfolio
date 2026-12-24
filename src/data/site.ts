/** Site-wide identity and contact details. PLACEHOLDER values — swap for real ones. */
export const site = {
  name: 'George Imhandegbelo',
  firstName: 'George',
  role: 'Frontend Engineer',
  summary:
    'Fullstack MERN developer, focused on the frontend. I build interfaces that load in under a second, score higher on accessibility, and convert better on mobile.',
  email: 'abramgeo5@gmail.com',
  location: 'Available for agency contracts · Remote',
  links: {
    github: 'https://github.com/Imhandegbelo',
    linkedin: 'https://www.linkedin.com/george-imhandegbelo',
  },
  /** Headline metrics from the CV — surfaced in the hero stats band. */
  stats: [
    { value: 1, prefix: '<', suffix: 's', label: 'Page load time, down from 3.5s' },
    { value: 23, prefix: '+', suffix: '%', label: 'Accessibility score improvement' },
    { value: 30, prefix: '+', suffix: '%', label: 'Mobile user engagement' },
    { value: 2, prefix: 'Top ', suffix: '%', label: 'Graduating class ranking' },
  ],
} as const
