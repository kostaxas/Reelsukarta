// Builds labelled contact-sheet JPGs from a folder of photos (dev helper).
import sharp from 'sharp'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
const [, , dir, out, cols = 5] = process.argv
const files = readdirSync(dir).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b))
const W = 320, H = 400
const tiles = await Promise.all(files.map(async (f, i) => {
  const img = await sharp(join(dir, f)).rotate().resize(W, H, { fit: 'cover', position: 'attention' }).toBuffer()
  const label = Buffer.from(`<svg width="${W}" height="${H}"><rect x="0" y="0" width="${W}" height="30" fill="black" opacity="0.7"/><text x="8" y="21" font-size="18" fill="white" font-family="Arial">${f}</text></svg>`)
  return sharp(img).composite([{ input: label }]).toBuffer()
}))
const c = +cols, rows = Math.ceil(tiles.length / c)
await sharp({ create: { width: W * c, height: H * rows, channels: 3, background: '#111' } })
  .composite(tiles.map((t, i) => ({ input: t, left: (i % c) * W, top: Math.floor(i / c) * H })))
  .jpeg({ quality: 70 }).toFile(out)
console.log(out, files.length)
