/**
 * Project case-study data.
 * ---------------------------------------------------------------------------
 * PLACEHOLDER CONTENT — swap titles, copy, metrics and URLs for the real CV
 * details. Everything on the site maps from this file, so no component edits
 * are needed when the real projects land.
 */

export type Project = {
  id: string;
  title: string;
  /** George's contribution on the project. */
  role: string;
  /** One-liner used on cards and meta descriptions. */
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  results: string[];
  techStack: string[];
  /** Placeholder screenshot — replace with real captures (1200×750). */
  image: string;
  /** Secondary visual used in the case-study gallery. */
  galleryImage: string;
  liveUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    id: "ironforge",
    title: "IronForge Construction",
    role: "Frontend Engineer",
    description:
      "Full-service commercial, industrial, and residential construction company website engineered to showcase 25+ years of landmark projects and convert prospective clients.",
    challenge:
      "Commercial and industrial decision-makers needed a fast, trustworthy way to evaluate IronForge’s portfolio, certifications, and 4-step process before submitting a project quote request.",
    solution:
      "Built a high-contrast, responsive landing page featuring hero metrics, a filterable-style project showcase, a step-by-step process breakdown, client testimonials, interactive FAQs, and a streamlined quote request form.",
    features: [
      "Hero section highlighting 4.9/5 client rating, 850+ projects completed, and 98% on-time delivery",
      "Service catalog covering Commercial, Industrial & Warehousing, Residential, Design-Build, Construction Management, and Renovation",
      "Featured portfolio showcasing landmarks across Denver, Portland, Austin, and Phoenix",
      "Structured 4-stage process overview (Consultation, Design & Plan, Build, Handover)",
      "Interactive FAQ accordion and lead-capture quote form with project-type selection",
    ],
    results: [
      "4.9/5 average rating across 312 client reviews",
      "Clear presentation of 4M+ sq ft built across 18 licensed states",
      "Direct conversion path via phone, email, and one-business-day estimate form",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/ironforge.webp",
    galleryImage: "/images/projects/ironforge.webp",
    liveUrl: "https://ironforge-construction.vercel.app/",
    githubUrl: "https://github.com/Imhandegbelo",
  },
  {
    id: "getlinked",
    title: "GetLinked Tech Hackathon 1.0",
    role: "Frontend Engineer",
    description:
      "Event landing page for the GetLinked Tech Hackathon 1.0 designed to showcase the competition’s mission, judging criteria, prizes, and sponsors while driving participant registrations.",
    challenge:
      "Aspiring developers, designers, and tech visionaries needed an engaging, well-structured hub to review hackathon rules, evaluation standards, prize tiers, and FAQs before signing up.",
    solution:
      "Built a high-contrast, dark-themed landing page featuring a countdown timer, clear editorial sections for rules and judging criteria, an interactive FAQ accordion, prize breakdowns, and a prominent registration flow.",
    features: [
      'Hero section featuring a "Register" CTA, event tagline, and countdown timer',
      "Introduction and Rules & Guidelines sections outlining the hackathon’s vision",
      "Judging Criteria breakdown covering Innovation and Creativity, Functionality, Impact and Relevance, Technical Complexity, and Adherence to Hackathon Rules",
      "Interactive FAQ accordion answering common questions about teams, project ideas, and post-event plans",
      "Prizes and Rewards showcase highlighting 1st (N400,000), 2nd (N300,000), and 3rd (N150,000) runner rewards",
      "Partners and Sponsors showcase, Privacy Policy, Standard License terms, and Lagos contact footer",
    ],
    results: [
      "Clear presentation of N850,000 in top runner prizes to incentivize participation",
      "Streamlined participant onboarding across rules, FAQs, and licensing terms",
      "Direct conversion path via Register links, social media channels, and contact info (+234 6707653444)",
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/projects/getlinked.webp",
    galleryImage: "/images/projects/getlinked.webp",
    liveUrl: "https://getlinked-lac.vercel.app/",
    githubUrl: "https://github.com/Imhandegbelo",
  },
  {
    id: "budeshi",
    title: "Budeshi Data Portal",
    role: "Frontend Engineer",
    description:
      "Nigerian government procurement transparency platform designed to empower citizens, journalists, and organizations with open contracting data and community-driven project monitoring.",
    challenge:
      "Citizens and oversight stakeholders needed an accessible, trustworthy portal to track public procurement projects, understand open contracting standards, and hold Ministries, Departments, and Agencies (MDAs) accountable.",
    solution:
      "Built a clean, responsive data portal landing page featuring headline milestone metrics, clear breakdowns of transparency frameworks, data highlights for MDAs and contractors, user testimonials, and an integrated chatbot and newsletter flow.",
    features: [
      'Hero section introducing the Budeshi Data Portal with an "Explore Projects" call to action and mobile dashboard preview',
      "Milestones tracker highlighting 15,511+ total projects, ₦30M total amount, and 25+ states covered",
      "Operational framework overview covering Freedom of Information (FOI), Open Contracting, Data Policy, OCDS, and State OCDS Portals in Nigeria",
      "Data highlights section showcasing Top MDAs by Project count and Top Contractors by Projects",
      "User testimonial spotlight featuring data journalist Yekeem Akinwale (2018 Reporter of the Year Award)",
      "Newsletter subscription form, resource links (Listing, Contractors, Visualization), legal policies, and an interactive chatbot widget",
      "Multiple dashboards for contributors, data managers, admins, and super admins with role-based access control and data visualization tools",
    ],
    results: [
      "Clear presentation of 15,511+ monitored public projects across 25+ Nigerian states",
      "Accessible public education on open contracting standards and FOI-backed accountability",
      "Direct engagement paths via project exploration, newsletter sign-up, chatbot support, and Abuja contact details (+2348109435439)",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/budeshi.webp",
    galleryImage: "/images/projects/budeshi.webp",
    liveUrl: "https://www.budeshi.ng/",
    githubUrl: "https://github.com/Imhandegbelo",
  },
  {
    id: "workflowpadi",
    title: "WorkflowPadi",
    role: "Frontend Engineer",
    description:
      "All-in-one scalable SaaS ERP and workflow management platform designed to help businesses streamline core operations—spanning tasks, procurement, vendors, HR, and finance—in a single unified workspace.",
    challenge:
      "Growing organizations often struggle with fragmented tools across departments, making it difficult to coordinate tasks, manage vendor and procurement lifecycles, and maintain visibility over HR and finance processes.",
    solution:
      "Built a centralized, scalable ERP platform that consolidates business process management and team collaboration into one intuitive, subscription-based workspace.",
    features: [
      "Task management and team collaboration tools to streamline day-to-day operations",
      "Procurement and vendor management modules for tracking sourcing and supplier relationships",
      "Integrated HR management tools to organize people operations and workflows",
      "Finance process management unified alongside operational data",
      "Scalable SaaS architecture tailored for growing teams and multi-department workflows",
    ],
    results: [
      "Unified task, procurement, vendor, HR, and finance workflows inside a single ERP platform",
      "Reduced operational friction by replacing disconnected departmental tools",
      "Positioned as a productivity-focused SaaS solution for cross-functional team collaboration",
    ],
    techStack: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    image: "/images/projects/workflowpadi.webp",
    galleryImage: "/images/projects/workflowpadi.webp",
    liveUrl: "https://workflowpadi.com/",
    githubUrl: "https://github.com/Imhandegbelo",
  },
  // {
  //   id: "oracleous",
  //   title: "Oracleous",
  //   role: "Frontend Developer",
  //   description:
  //     "Analytics dashboard translating dense operational data into clear, real-time decisions.",
  //   challenge:
  //     "The existing dashboard re-fetched and re-rendered the entire data set on every interaction, so analysts waited seconds for each click and abandoned the tool during peak hours.",
  //   solution:
  //     "Architected a memoised component tree with selector-based Redux Toolkit state, debounced websocket updates into batched renders, and designed a responsive dashboard grid that collapses from four columns to a single scrollable column on mobile.",
  //   features: [
  //     "Granular memoisation cutting unnecessary re-renders by an order of magnitude",
  //     "Batched realtime updates from websocket streams into a single paint",
  //     "Responsive chart grid with touch-friendly controls at 320px and up",
  //     "Dark, high-contrast theme meeting WCAG AA contrast ratios",
  //     "Cypress end-to-end suite covering the core reporting flows",
  //   ],
  //   results: [
  //     "Interaction latency reduced from ~800ms to under 100ms",
  //     "30% more engagement from mobile users via responsive design",
  //     "Core Web Vitals passing on all tested routes",
  //   ],
  //   techStack: [
  //     "Next.js",
  //     "TypeScript",
  //     "Redux Toolkit",
  //     "Tailwind CSS",
  //     "Cypress",
  //   ],
  //   image: "/images/projects/oracleous.svg",
  //   galleryImage: "/images/projects/oracleous-2.svg",
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com/",
  // },
  // {
  //   id: "springcore",
  //   title: "Springcore Africa",
  //   role: "MERN Developer",
  //   description:
  //     "Service-booking product with a GSAP-driven marketing site and a lean customer portal.",
  //   challenge:
  //     "The brand site and the booking portal shared one bloated bundle, and the marketing pages had no motion language — leaving the product feeling static and slow to load on 3G connections.",
  //   solution:
  //     "Split the codebase into marketing and application bundles, rebuilt the site on Next.js with static generation, and used GSAP ScrollTrigger timelines for cinematic reveals that only run when content enters the viewport.",
  //   features: [
  //     "ScrollTrigger-driven section reveals with full cleanup on unmount",
  //     "Statically generated marketing pages with a sub-second TTFB",
  //     "Optimistic UI on booking forms backed by an Express API",
  //     "Image pipeline with responsive srcsets and lazy decoding",
  //     "Focus-trapped modal flows tested with keyboard-only navigation",
  //   ],
  //   results: [
  //     "Largest Contentful Paint reduced to under 1s on mobile",
  //     "23% accessibility score improvement after the rebuild",
  //     "Bounce rate down on the landing page after the performance work",
  //   ],
  //   techStack: [
  //     "Next.js",
  //     "React",
  //     "Node.js",
  //     "Express",
  //     "GSAP",
  //     "Tailwind CSS",
  //   ],
  //   image: "/images/projects/springcore.svg",
  //   galleryImage: "/images/projects/springcore-2.svg",
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com/",
  // },
  // {
  //   id: "smarthive",
  //   title: "SmartHive Tech",
  //   role: "Frontend Engineer",
  //   description:
  //     "Fintech interface for cooperative savings — transaction flows built for trust and speed.",
  //   challenge:
  //     "Members were abandoning mid-transaction because the multi-step flow lost state on refresh, gave no feedback on slow networks, and broke badly on smaller Android devices.",
  //   solution:
  //     "Modelled the flow as a typed state machine in Redux Toolkit with persistence, added per-step validation and inline error states, and engineered a mobile-first layout that keeps balance and actions visible without scrolling at 320px.",
  //   features: [
  //     "Persisted multi-step transaction flow that survives refresh and back-navigation",
  //     "Optimistic updates with rollback on API failure",
  //     "Mobile-first layout verified at 320, 768, 1024 and 1440px",
  //     "Reusable component library documented in Storybook-style docs",
  //     "Unit tests with Vitest covering reducers, selectors and form logic",
  //   ],
  //   results: [
  //     "Transaction completion rate up after the flow rebuild",
  //     "30% more engagement from mobile users",
  //     "Sub-second interaction response across core flows",
  //   ],
  //   techStack: [
  //     "React",
  //     "TypeScript",
  //     "Redux Toolkit",
  //     "Vitest",
  //     "Tailwind CSS",
  //   ],
  //   image: "/images/projects/smarthive.svg",
  //   galleryImage: "/images/projects/smarthive-2.svg",
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com/",
  // },
];

/** Case-study route helper: `/projects/:id`. */
export function getProject(id: string | undefined): Project | undefined {
  return projects.find((project) => project.id === id);
}

/** Next project in the rotation, wrapping around the end of the list. */
export function getNextProject(id: string | undefined): Project {
  const index = projects.findIndex((project) => project.id === id);
  return projects[(index + 1) % projects.length];
}
