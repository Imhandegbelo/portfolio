/**
 * Verifies the remaining behaviours: stats/skills sections, the page-transition
 * panel mid-wipe, card hover glow, and prefers-reduced-motion.
 * Run with: node scripts/verify.mjs  (requires `npm run preview`)
 */
import { chromium } from 'playwright-core'
import { PNG } from 'pngjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const BASE = 'http://localhost:4173'
const OUT = 'C:/Users/USER/AppData/Local/Temp/portfolio-shots'
const errors = []

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--hide-scrollbars'] })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()
page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`))
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

// 1. Stats + skills sections
await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
await page.evaluate(() => document.fonts.ready).catch(() => {})
await page.waitForTimeout(2200)
await page.evaluate(() => document.querySelector('#stats')?.scrollIntoView({ block: 'center' }))
await page.waitForTimeout(2000)
await page.screenshot({ path: join(OUT, 'v1-stats.png') })

await page.evaluate(() => document.querySelectorAll('section')[2]?.scrollIntoView({ block: 'start' }))
await page.waitForTimeout(2000)
await page.screenshot({ path: join(OUT, 'v2-skills.png') })

// 2. Card hover glow (pointer sits over the first project card)
await page.evaluate(() => document.querySelector('#work')?.scrollIntoView({ block: 'start' }))
await page.waitForTimeout(1600)
const card = await page.locator('#work a').first().boundingBox()
if (card) await page.mouse.move(card.x + card.width / 2, card.y + card.height / 2)
await page.waitForTimeout(900)
await page.screenshot({ path: join(OUT, 'v3-hover.png') })

// 3. Page transition mid-wipe (panel covering the viewport)
await page.mouse.click(card.x + card.width / 2, card.y + card.height / 2)
await page.waitForTimeout(620) // exit (0.5s) + into enter
const midState = await page.evaluate(() => ({
  path: location.pathname,
  panelTransform: getComputedStyle(document.getElementById('page-transition')).transform,
}))
console.log('mid-transition:', JSON.stringify(midState))
await page.screenshot({ path: join(OUT, 'v4-transition.png') })
await page.waitForTimeout(1400)
const endState = await page.evaluate(() => ({
  path: location.pathname,
  h1: document.querySelector('h1')?.textContent?.trim(),
  panelVisibility: getComputedStyle(document.getElementById('page-transition')).visibility,
}))
console.log('after transition:', JSON.stringify(endState))
await page.screenshot({ path: join(OUT, 'v5-after-transition.png') })

await context.close()

// 4. prefers-reduced-motion: everything must be visible without animation
const rmContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
const rmPage = await rmContext.newPage()
rmPage.on('pageerror', (e) => errors.push(`[reduced] pageerror: ${e.message}`))
await rmPage.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
await rmPage.waitForTimeout(1500)
const rmState = await rmPage.evaluate(() => {
  const heroLines = [...document.querySelectorAll('[data-hero-line]')].map(
    (el) => getComputedStyle(el).opacity,
  )
  const reveals = [...document.querySelectorAll('[data-reveal]')].slice(0, 6).map((el) => getComputedStyle(el).opacity)
  return { heroLines, reveals, title: document.querySelector('h1')?.textContent?.trim() }
})
console.log('reduced-motion:', JSON.stringify(rmState))
await rmPage.screenshot({ path: join(OUT, 'v6-reduced.png') })
await rmContext.close()
await browser.close()

// Compose all verification shots into one sheet (unique dimensions).
const names = ['v1-stats.png', 'v2-skills.png', 'v3-hover.png', 'v4-transition.png', 'v5-after-transition.png', 'v6-reduced.png']
const images = names.map((n) => PNG.sync.read(readFileSync(join(OUT, n))))
const gap = 6
const width = images[0].width
const height = images.reduce((s, i) => s + i.height + gap, 0)
const sheet = new PNG({ width, height, color: 0x050506 })
let y = 0
for (const img of images) {
  PNG.bitblt(img, img, 0, 0, img.width, img.height, 0, 0)
  PNG.bitblt(img, sheet, 0, 0, img.width, img.height, 0, y)
  y += img.height + gap
}
writeFileSync(join(OUT, 'sheet-verify.png'), PNG.sync.write(sheet))
console.log(`sheet-verify.png ${width}x${height}`)

console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'No console or page errors.')
