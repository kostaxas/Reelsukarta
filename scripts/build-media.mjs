// Makes the video covers for every video in src/content.js `media`, at the shape of their frame.
//
// Usage:
//   node scripts/build-media.mjs --covers "<folder>"
//
// YouTube covers are downloaded automatically (best size available, black letterbox bars trimmed).
// Instagram covers can't be fetched by a script: save each reel's cover as <reel id>.jpg in the
// --covers folder (any .jpg/.png/.webp named after the id works). A file there also overrides
// a YouTube cover.
import sharp from 'sharp'
import { mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join, parse } from 'node:path'
import { pathToFileURL } from 'node:url'
import { MEDIA_SLOTS } from '../src/slots.js'

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => (v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a), []))
const { media } = await import(pathToFileURL(join(process.cwd(), 'src', 'content.js')).href)
const covers = args.covers
  ? Object.fromEntries(readdirSync(args.covers).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => [parse(f).name, join(args.covers, f)]))
  : {}

const all = [media.podcast, ...media.series, ...media.reels, ...media.solo, ...media.disko]

async function youtubeCover(id) {
  for (const size of ['maxresdefault', 'sddefault', 'hqdefault']) {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/${size}.jpg`)
    if (res.ok) return Buffer.from(await res.arrayBuffer())
  }
  throw new Error(`no YouTube cover for ${id}`)
}

for (const slot of Object.keys(MEDIA_SLOTS)) {
  rmSync(join('public', 'img', slot), { recursive: true, force: true })
  mkdirSync(join('public', 'img', slot), { recursive: true })
}

let missing = 0
for (const v of all) {
  const { ratio, widths } = MEDIA_SLOTS[v.kind]
  let input = covers[v.id]
  if (!input && v.kind === 'yt') input = await youtubeCover(v.id)
  if (!input) {
    console.error(`missing cover: ${v.id} (${v.url})`)
    missing++
    continue
  }
  // Older YouTube covers are 4:3 with black bars; trim them before cropping to 16:9.
  const trimmed = await sharp(input).trim({ background: '#000000', threshold: 18 }).toBuffer().catch(() => input)
  for (const w of widths) {
    await sharp(trimmed)
      .resize(w, Math.round(w / ratio), { fit: 'cover', position: 'attention', kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: 80 })
      .toFile(join('public', 'img', v.kind, `${v.id}-${w}.webp`))
  }
  console.log('ok', v.kind, v.id)
}
if (missing) process.exit(1)
