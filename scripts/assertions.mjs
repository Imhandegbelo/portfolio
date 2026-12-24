/**
 * Assertion-based verification of interactive behaviour.
 * Run with: node scripts/assertions.mjs  (requires `npm run preview`)
 */
import { chromium } from 'playwright-core'

const BASE = 'http://localhost:4173'
const results = []
const check = (name, pass, detail = '') =>
  results.push(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--hide-scrollbars'] })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()
const pageErrors = []
page.on('pageerror', (e) => pageErrors.push(e.message))
page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()))

await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
await page.evaluate(() => document.fonts.ready).catch(() => {})
await page.waitForTimeout(2200)

// --- structure / a11y -------------------------------------------------------
check('single h1 on home', (await page.locator('h1').count()) === 1)
check(
  'landmarks present',
  (await page.locator('header').count()) >= 1 &&
    (await page.locator('main').count()) === 1 &&
    (await page.locator('footer').count()) === 1,
)
check('skip link is first focusable', await page.evaluate(() => document.querySelector('a')?.classList.contains('skip-link')))
check(
  'all content images have alt text',
  await page.evaluate(() => [...document.images].every((img) => img.alt.trim().length > 0)),
)
check(
  'nav buttons have accessible names',
  await page.evaluate(() =>
    [...document.querySelectorAll('button, a')].every(
      (el) => (el.textContent ?? '').trim().length > 0 || el.getAttribute('aria-label'),
    ),
  ),
)
// Keyboard-focus the skip link and inspect the applied outline.
await page.evaluate(() => document.body.focus())
await page.keyboard.press('Tab')
const focusOutline = await page.evaluate(() => {
  const el = document.activeElement
  const cs = getComputedStyle(el)
  return {
    tag: el.tagName,
    cls: el.className,
    style: cs.outlineStyle,
    width: cs.outlineWidth,
    matches: el.matches(':focus-visible'),
  }
})
check(
  'focus-visible outline is drawn',
  focusOutline.style !== 'none' && parseFloat(focusOutline.width) > 0,
  JSON.stringify(focusOutline),
)

// --- reveal animations ------------------------------------------------------
await page.evaluate(() => document.querySelector('#work')?.scrollIntoView({ block: 'start' }))
await page.waitForTimeout(1600)
const revealState = await page.evaluate(() =>
  [...document.querySelectorAll('#work [data-reveal]')].map((el) => {
    const rect = el.getBoundingClientRect()
    const inView = rect.top < window.innerHeight && rect.bottom > 0
    return { inView, opacity: Number(getComputedStyle(el).opacity) }
  }),
)
check(
  'in-view reveals are fully shown',
  revealState.filter((r) => r.inView).every((r) => r.opacity > 0.98),
  JSON.stringify(revealState),
)
check(
  'below-fold reveals are pre-hidden (no layout shift)',
  revealState.filter((r) => !r.inView).every((r) => r.opacity === 0),
  JSON.stringify(revealState),
)

// --- hover glow on project card --------------------------------------------
const card = await page.locator('#work a').first().boundingBox()
await page.mouse.move(card.x + card.width / 2, card.y + 120)
await page.waitForTimeout(700)
const hover = await page.evaluate(() => {
  const link = document.querySelector('#work a')
  const glow = link.querySelector('span[style*="radial"]')
  const img = link.querySelector('img')
  const cs = getComputedStyle(img)
  return {
    glowOpacity: Number(getComputedStyle(glow).opacity),
    // Tailwind v4 may drive scale via the `scale` property or `transform`.
    scale: cs.scale,
    transform: cs.transform,
    titleColor: getComputedStyle(link.querySelector('h3')).color,
  }
})
check('cursor glow fades in on hover', hover.glowOpacity > 0.5, `opacity=${hover.glowOpacity}`)
check(
  'thumbnail scales on hover',
  hover.scale !== 'none' && hover.scale !== '' && hover.scale !== '1',
  `scale=${hover.scale} transform=${hover.transform}`,
)
check('title recolours on hover', hover.titleColor === 'rgb(133, 165, 255)', hover.titleColor)

// --- page transition --------------------------------------------------------
const panel = () =>
  page.evaluate(() => {
    const el = document.getElementById('page-transition')
    const cs = getComputedStyle(el)
    const m = new DOMMatrixReadOnly(cs.transform)
    return { y: Math.round(m.m42), height: el.offsetHeight, visibility: cs.visibility }
  })

await page.mouse.click(card.x + card.width / 2, card.y + 120)
await page.waitForTimeout(240)
const mid = await panel()
check(
  'exit panel wipes over the viewport mid-transition',
  mid.y >= 0 && mid.y < mid.height,
  `y=${mid.y}/${mid.height}`,
)

await page.waitForTimeout(1600)
const after = await page.evaluate(() => ({
  path: location.pathname,
  title: document.querySelector('h1')?.textContent?.trim(),
  panel: (() => {
    const el = document.getElementById('page-transition')
    const m = new DOMMatrixReadOnly(getComputedStyle(el).transform)
    return Math.round(m.m42)
  })(),
}))
check('route changed to project page', after.path === '/projects/budeshi', after.path)
check('project page rendered its title', after.title === 'Budeshi', String(after.title))
check('panel parked back off-screen', after.panel >= 900 - 2, `y=${after.panel}`)
check('no console/page errors during navigation', pageErrors.length === 0, pageErrors.join(' | '))

// --- next project + back home ------------------------------------------------
await page.click('nav[aria-label="Project navigation"] a[href^="/projects/"]')
await page.waitForTimeout(1600)
const nextPath = await page.evaluate(() => location.pathname)
check('next-project link routes forward', nextPath.startsWith('/projects/'), nextPath)

await page.click('header a[aria-label*="home"], header nav a')
await page.waitForTimeout(1600)
check('nav logo returns home', (await page.evaluate(() => location.pathname)) === '/')

// --- reduced motion ----------------------------------------------------------
const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const rmPage = await rm.newPage()
rmPage.on('pageerror', (e) => pageErrors.push(`[reduced] ${e.message}`))
await rmPage.goto(`${BASE}/projects/oracleous`, { waitUntil: 'domcontentloaded', timeout: 60000 })
await rmPage.waitForTimeout(1200)
const rmVisible = await rmPage.evaluate(() => {
  const els = [...document.querySelectorAll('[data-reveal], [data-hero-line], [data-project-title]')]
  return els.length > 0 && els.every((el) => Number(getComputedStyle(el).opacity) > 0.98)
})
check('reduced-motion keeps all content visible', rmVisible)
check('no errors under reduced motion', pageErrors.length === 0, pageErrors.join(' | '))

await rm.close()
await browser.close()

console.log(results.join('\n'))
const failed = results.filter((r) => r.startsWith('FAIL'))
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exitCode = failed.length ? 1 : 0
