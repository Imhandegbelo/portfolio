/**
 * Generates the placeholder project screenshots used in the case studies.
 * Run with: node scripts/gen-placeholders.mjs
 * Replace the outputs with real captures (1200×750) when available.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'projects')
mkdirSync(outDir, { recursive: true })

const projects = [
  { id: 'budeshi', title: 'Budeshi', accent: '#3b6dfb', soft: '#85a5ff' },
  { id: 'oracleous', title: 'Oracleous', accent: '#10b981', soft: '#34d399' },
  { id: 'springcore', title: 'Springcore Africa', accent: '#fbbf24', soft: '#fcd34d' },
  { id: 'smarthive', title: 'SmartHive Tech', accent: '#5b86ff', soft: '#a5c0ff' },
]

const font = "'Space Grotesk','Inter',sans-serif"
const bg = '#0a0b0e'
const panel = '#0e1014'
const line = '#1a1d24'
const muted = '#565d6b'
const text = '#e6e9ef'

const grid = `
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0v40" fill="none" stroke="#ffffff" stroke-opacity="0.03"/>
    </pattern>
    <radialGradient id="glow" cx="70%" cy="0%" r="80%">
      <stop offset="0%" stop-color="ACCENT" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="ACCENT" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="750" fill="${bg}"/>
  <rect width="1200" height="750" fill="url(#glow)"/>
  <rect width="1200" height="750" fill="url(#grid)"/>`

const chrome = (title) => `
  <rect x="48" y="40" width="1104" height="60" rx="14" fill="${panel}" stroke="${line}"/>
  <circle cx="82" cy="70" r="6" fill="${line}"/>
  <circle cx="104" cy="70" r="6" fill="${line}"/>
  <circle cx="126" cy="70" r="6" fill="${line}"/>
  <rect x="160" y="56" width="520" height="28" rx="14" fill="#121419"/>
  <text x="176" y="75" font-family="${font}" font-size="14" fill="${muted}">${title}</text>
  <rect x="1040" y="54" width="90" height="32" rx="16" fill="ACCENT" fill-opacity="0.18"/>
  <text x="1063" y="75" font-family="${font}" font-size="13" fill="SOFT">Live</text>`

const caption = (label) => `
  <text x="48" y="726" font-family="${font}" font-size="13" fill="${muted}">${label}</text>
  <text x="1152" y="726" text-anchor="end" font-family="${font}" font-size="13" fill="${muted}">placeholder</text>`

function dashboard({ id, title, accent, soft }) {
  const stats = [0, 1, 2, 3]
    .map(
      (i) => `
    <rect x="${316 + i * 212}" y="130" width="196" height="112" rx="16" fill="${panel}" stroke="${line}"/>
    <rect x="${336 + i * 212}" y="156" width="72" height="10" rx="5" fill="${line}"/>
    <text x="${336 + i * 212}" y="212" font-family="${font}" font-size="30" font-weight="600" fill="${i === 0 ? soft : text}">${['1.0s', '+23%', '+30%', '98/100'][i]}</text>`,
    )
    .join('')

  const bars = [42, 78, 56, 96, 64, 88, 50]
    .map(
      (h, i) =>
        `<rect x="${348 + i * 54}" y="${560 - h * 3}" width="30" height="${h * 3}" rx="6" fill="${i % 3 === 0 ? accent : line}"/>`,
    )
    .join('')

  const rows = [0, 1, 2, 3, 4]
    .map(
      (i) => `
      <rect x="778" y="${404 + i * 54}" width="354" height="42" rx="10" fill="#121419"/>
      <circle cx="802" cy="${425 + i * 54}" r="9" fill="${i === 0 ? accent : line}"/>
      <rect x="824" y="${417 + i * 54}" width="${140 - i * 12}" height="8" rx="4" fill="${line}"/>
      <rect x="1024" y="${417 + i * 54}" width="86" height="8" rx="4" fill="${line}"/>`,
    )
    .join('')

  return `${grid}
  ${chrome(`${id}.example.com`)}
  <text x="48" y="164" font-family="${font}" font-size="34" font-weight="600" fill="${text}">${title}</text>
  <rect x="60" y="196" width="220" height="508" rx="18" fill="${panel}" stroke="${line}"/>
  ${[0, 1, 2, 3, 4, 5]
    .map(
      (i) =>
        `<rect x="84" y="${232 + i * 52}" width="${i === 0 ? 172 : 140}" height="${i === 0 ? 36 : 14}" rx="${i === 0 ? 18 : 7}" fill="${i === 0 ? accent : line}" fill-opacity="${i === 0 ? 0.9 : 1}"/>`,
    )
    .join('')}
  ${stats}
  <rect x="316" y="270" width="836" height="300" rx="18" fill="${panel}" stroke="${line}"/>
  <rect x="340" y="294" width="160" height="12" rx="6" fill="${line}"/>
  <path d="M348 540 ${[42, 78, 56, 96, 64, 88, 50]
    .map((h, i) => `L${348 + i * 54} ${560 - h * 3}`)
    .join(' ')}" fill="none" stroke="${soft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
  ${bars}
  <rect x="766" y="378" width="378" height="290" rx="18" fill="${panel}" stroke="${line}"/>
  <rect x="778" y="394" width="130" height="12" rx="6" fill="${line}"/>
  ${rows}
  ${caption('Dashboard view')}`
}

function detail({ id, title, accent, soft }) {
  const chips = ['React', 'TypeScript', 'Tailwind']
    .map(
      (c, i) => `
    <rect x="${60 + i * 132}" y="612" width="120" height="36" rx="18" fill="${panel}" stroke="${line}"/>
    <text x="${82 + i * 132}" y="635" font-family="${font}" font-size="14" fill="#9aa3b2">${c}</text>`,
    )
    .join('')

  const phone = (x, offset) => `
    <rect x="${x}" y="170" width="250" height="500" rx="30" fill="${panel}" stroke="${line}" stroke-width="2"/>
    <rect x="${x + 95}" y="192" width="60" height="8" rx="4" fill="${line}"/>
    <rect x="${x + 24}" y="226" width="202" height="120" rx="16" fill="#121419"/>
    <rect x="${x + 44}" y="250" width="90" height="10" rx="5" fill="${line}"/>
    <text x="${x + 44}" y="312" font-family="${font}" font-size="28" font-weight="600" fill="${offset ? soft : text}">${offset ? '+30%' : '&lt;1s'}</text>
    ${[0, 1, 2]
      .map(
        (i) =>
          `<rect x="${x + 24}" y="${366 + i * 66}" width="202" height="52" rx="14" fill="#121419"/>
           <circle cx="${x + 48}" cy="${392 + i * 66}" r="9" fill="${i === 0 ? accent : line}"/>
           <rect x="${x + 70}" y="${384 + i * 66}" width="${120 - i * 18}" height="8" rx="4" fill="${line}"/>
           <rect x="${x + 70}" y="${402 + i * 66}" width="76" height="6" rx="3" fill="${line}" fill-opacity="0.7"/>`,
      )
      .join('')}
    <rect x="${x + 24}" y="590" width="202" height="44" rx="22" fill="${accent}" fill-opacity="0.9"/>`

  return `${grid}
  ${chrome(`${id}.example.com/responsive`)}
  <text x="48" y="164" font-family="${font}" font-size="34" font-weight="600" fill="${text}">${title}</text>
  <text x="48" y="196" font-family="${font}" font-size="16" fill="${muted}">Responsive layouts verified at 320 · 768 · 1024 · 1440px</text>
  ${phone(60, 0)}
  ${phone(338, 1)}
  <rect x="628" y="170" width="524" height="500" rx="24" fill="${panel}" stroke="${line}"/>
  <rect x="656" y="202" width="220" height="14" rx="7" fill="${line}"/>
  <rect x="656" y="234" width="330" height="10" rx="5" fill="${line}" fill-opacity="0.7"/>
  <rect x="656" y="258" width="280" height="10" rx="5" fill="${line}" fill-opacity="0.5"/>
  <rect x="656" y="304" width="468" height="180" rx="18" fill="#121419"/>
  <path d="M684 452 ${[64, 118, 86, 152, 104, 140, 92, 168]
    .map((h, i) => `L${684 + i * 62} ${452 - h}`)
    .join(' ')}" fill="none" stroke="${soft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="656" y="512" width="220" height="130" rx="18" fill="#121419"/>
  <rect x="896" y="512" width="228" height="130" rx="18" fill="#121419"/>
  <circle cx="766" cy="577" r="42" fill="none" stroke="${line}" stroke-width="12"/>
  <path d="M766 535 a42 42 0 0 1 36 63" fill="none" stroke="${accent}" stroke-width="12" stroke-linecap="round"/>
  <rect x="926" y="546" width="120" height="12" rx="6" fill="${line}"/>
  <rect x="926" y="576" width="160" height="12" rx="6" fill="${line}"/>
  <rect x="926" y="606" width="90" height="12" rx="6" fill="${line}"/>
  ${chips}
  ${caption('Responsive detail view')}`
}

for (const project of projects) {
  const variants = [
    [`${project.id}.svg`, dashboard(project)],
    [`${project.id}-2.svg`, detail(project)],
  ]

  for (const [name, body] of variants) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" role="img" aria-label="${project.title} placeholder screenshot">${body.replace(/ACCENT/g, project.accent).replace(/SOFT/g, project.soft)}</svg>`
    writeFileSync(join(outDir, name), svg)
    console.log(`wrote ${name}`)
  }
}
