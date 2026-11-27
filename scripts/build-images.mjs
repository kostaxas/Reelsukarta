// Cuts every photo the site uses from the full-size originals, at the exact shape of the frame
// it sits in, in two sizes (normal and retina). Reads which photo goes where from src/content.js.
//
// Usage:
//   node scripts/build-images.mjs --tour "<folder with tour originals>" --disko "<folder with Patėvio Diskografija originals>"
//
// A photo is named in content.js by its original file name without extension, lower-case
// (e.g. '9-img_6416' for 9-IMG_6416.jpg). Add `focus: 'top' | 'left' | ...` to steer the crop;
// without it the crop keeps the busiest part of the picture (faces, usually).
import sharp from 'sharp'
import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join, parse } from 'node:path'
import { pathToFileURL } from 'node:url'
import { SLOTS } from '../src/slots.js'

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => (v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a), []))
if (!args.tour || !args.disko) {
  console.error('usage: build-images.mjs --tour <dir> --disko <dir>')
  process.exit(1)
}
const content = await import(pathToFileURL(join(process.cwd(), 'src', 'content.js')).href)

const index = (dir) => Object.fromEntries(readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).map((f) => [parse(f).name.toLowerCase(), join(dir, f)]))
const tour = index(args.tour)
const disko = index(args.disko)

const jobs = [
  ...content.reel.map((p) => ({ ...p, slot: 'reel', from: tour })),
  ...content.stack.map((p) => ({ ...p, slot: 'stack', from: tour })),
  ...content.comedians.flatMap((c) => [
    { photo: c.photo, focus: c.focus, slot: 'duo', from: tour },
    { photo: c.photo, focus: 'attention', slot: 'avatar', from: tour },
  ]),
  ...content.diskografija.map((p) => ({ ...p, slot: 'disko', from: disko })),
]

for (const slot of Object.keys(SLOTS)) {
  rmSync(join('public', 'img', slot), { recursive: true, force: true })
  mkdirSync(join('public', 'img', slot), { recursive: true })
}

let total = 0
for (const job of jobs) {
  const file = job.from[job.photo]
  if (!file) throw new Error(`No original found for "${job.photo}" (slot ${job.slot})`)
  const { ratio, widths } = SLOTS[job.slot]
  const position = !job.focus || job.focus === 'attention' ? sharp.strategy.attention : job.focus
  for (const w of widths) {
    const h = Math.round(w / ratio)
    const info = await sharp(file)
      .rotate()
      .resize(w, h, { fit: 'cover', position, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: w >= 900 ? 80 : 78, effort: 6, smartSubsample: true })
      .toFile(join('public', 'img', job.slot, `${job.photo}-${w}.webp`))
    total += info.size
  }
  console.log(`${job.slot.padEnd(6)} ${job.photo}`)
}
console.log(`done: ${jobs.length} photos, ${(total / 1024 / 1024).toFixed(1)} MB in all sizes`)
