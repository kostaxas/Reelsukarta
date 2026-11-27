// Turns original photos into web-ready WebP files in public/img/<set>/.
// Usage: node scripts/optimize-images.mjs <source-folder> <set-name> [file-prefix]
// Each photo gets two widths (-640 and -1280), EXIF rotation applied, metadata stripped.
import sharp from 'sharp'
import { readdirSync, mkdirSync } from 'node:fs'
import { join, parse } from 'node:path'

const [, , src, set, prefix = ''] = process.argv
if (!src || !set) { console.error('usage: optimize-images.mjs <src> <set> [prefix]'); process.exit(1) }
const out = join('public', 'img', set)
mkdirSync(out, { recursive: true })
const files = readdirSync(src).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f))
for (const f of files) {
  const base = prefix + parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  for (const w of [640, 1280]) {
    const info = await sharp(join(src, f)).rotate().resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w > 1000 ? 74 : 70, effort: 5 }).toFile(join(out, `${base}-${w}.webp`))
    if (w === 1280) console.log(`${base}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
  }
}
