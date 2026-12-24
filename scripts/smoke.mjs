/**
 * Headless smoke test: loads the site in system Chrome, captures screenshots
 * at key breakpoints/routes and reports console/page errors.
 * Run with: node scripts/smoke.mjs   (requires `npm run preview` to be running)
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const OUT = join(process.env.TEMP ?? '.', 'portfolio-shots')
mkdirSync(OUT, { recursive: true })

const errors = []

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
})

const shoot = async (name, { width, height }, path, prep) => {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 })
  const page = await context.newPage()

  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`[console:${name}] ${msg.text()}`)
  })
  page.on('pageerror', (err) => errors.push(`[pageerror:${name}] ${err.message}`))

  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.evaluate(() => document.fonts.ready).catch(() => {})
  await page.waitForTimeout(2200) // entrance animations
  if (prep) await prep(page)
  await page.screenshot({ path: join(OUT, `${name}.png`) })
  await context.close()
  console.log(`captured ${name}`)
}

const scrollTo = (selector) => async (page) => {
  await page.evaluate((sel) => document.querySelector(sel)?.scrollIntoView({ block: 'start' }), selector)
  await page.waitForTimeout(1800) // reveal animations
}

await shoot('01-home-hero', { width: 1440, height: 900 }, '/')
await shoot('02-home-work', { width: 1440, height: 900 }, '/', scrollTo('#work'))
await shoot('03-home-experience', { width: 1440, height: 900 }, '/', scrollTo('#experience'))
await shoot('04-home-footer', { width: 1440, height: 900 }, '/', scrollTo('#contact'))
await shoot('05-project-detail', { width: 1440, height: 900 }, '/projects/budeshi')
await shoot('06-home-mobile', { width: 375, height: 720 }, '/')
await shoot('07-home-320', { width: 320, height: 640 }, '/')
await shoot('08-project-mobile', { width: 375, height: 720 }, '/projects/oracleous')
await shoot('09-home-tablet', { width: 768, height: 1024 }, '/', scrollTo('#work'))

// Mobile menu open state
await (async () => {
  const context = await browser.newContext({ viewport: { width: 375, height: 720 } })
  const page = await context.newPage()
  page.on('pageerror', (err) => errors.push(`[pageerror:menu] ${err.message}`))
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.click('button[aria-label="Open menu"]')
  await page.waitForTimeout(900)
  await page.screenshot({ path: join(OUT, '10-mobile-menu.png') })
  await context.close()
  console.log('captured 10-mobile-menu')
})()

await browser.close()

if (errors.length) {
  console.log('\nERRORS:')
  for (const error of errors) console.log(` - ${error}`)
  process.exitCode = 1
} else {
  console.log('\nNo console or page errors.')
}
console.log(`Screenshots: ${OUT}`)
