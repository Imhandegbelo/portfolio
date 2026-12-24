import { PNG } from 'pngjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'C:/Users/USER/AppData/Local/Temp/portfolio-shots'

const load = (name) => PNG.sync.read(readFileSync(join(dir, name)))

/** Stack screenshots vertically into one sheet. */
function stackVertical(names, outName) {
  const images = names.map(load)
  const width = Math.max(...images.map((i) => i.width))
  const height = images.reduce((sum, i) => sum + i.height + 8, 0)
  const out = new PNG({ width, height, color: 0x050506 })

  let y = 0
  for (const img of images) {
    PNG.bitblt(img, out, 0, 0, img.width, img.height, Math.floor((width - img.width) / 2), y)
    y += img.height + 8
  }
  writeFileSync(join(dir, outName), PNG.sync.write(out))
  console.log(`${outName} ${width}x${height}`)
}

/** Place screenshots side by side, top-aligned. */
function stackHorizontal(names, outName) {
  const images = names.map(load)
  const gap = 8
  const width = images.reduce((sum, i) => sum + i.width + gap, 0) - gap
  const height = Math.max(...images.map((i) => i.height))
  const out = new PNG({ width, height, color: 0x050506 })

  let x = 0
  for (const img of images) {
    PNG.bitblt(img, out, 0, 0, img.width, img.height, x, 0)
    x += img.width + gap
  }
  writeFileSync(join(dir, outName), PNG.sync.write(out))
  console.log(`${outName} ${width}x${height}`)
}

stackVertical(
  ['01-home-hero.png', '02-home-work.png', '03-home-experience.png', '04-home-footer.png'],
  'sheet-desktop.png',
)
stackVertical(['05-project-detail.png', '09-home-tablet.png'], 'sheet-project.png')
stackHorizontal(
  ['06-home-mobile.png', '07-home-320.png', '08-project-mobile.png', '10-mobile-menu.png'],
  'sheet-mobile.png',
)
