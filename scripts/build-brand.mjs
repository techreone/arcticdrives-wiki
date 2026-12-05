// Build the Arctic Drive brand set + web-ready screenshots.
// Run from the repo root: node scripts/build-brand.mjs
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const shots = 'D:/Project/_shots/hi'
const out = path.join(root, 'public/images/arctic-drive')
const site = path.join(root, 'public/images/site')
const brand = path.join(root, 'assets/brand-master')
fs.mkdirSync(out, { recursive: true })
fs.mkdirSync(site, { recursive: true })
fs.mkdirSync(brand, { recursive: true })

const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b2138"/>
      <stop offset="1" stop-color="#06111f"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="108" fill="url(#ice)"/>
  <rect x="10" y="10" width="492" height="492" rx="98" fill="none" stroke="#1c3a55" stroke-width="4"/>
  <circle cx="256" cy="262" r="148" fill="none" stroke="#f0f9ff" stroke-width="44"/>
  <circle cx="256" cy="262" r="70" fill="#7dd3fc"/>
  <circle cx="256" cy="262" r="30" fill="#06111f"/>
  <path d="M256 192V120M196 294L132 338M316 294L380 338" stroke="#f0f9ff" stroke-width="34" stroke-linecap="round"/>
  <path d="M256 54l34 30h-68z" fill="#f97316"/>
</svg>`

fs.writeFileSync(path.join(brand, 'mark.svg'), mark)
fs.writeFileSync(path.join(root, 'public/images/site/mark.svg'), mark)

for (const size of [512, 256]) {
  const png = await sharp(Buffer.from(mark)).resize(size, size).png().toBuffer()
  fs.writeFileSync(path.join(brand, `mark-${size}.png`), png)
  fs.writeFileSync(path.join(site, `mark-${size}.png`), png)
  await sharp(Buffer.from(mark)).resize(size, size).webp({ quality: 90 }).toFile(path.join(site, `mark-${size}.webp`))
}
await sharp(Buffer.from(mark)).resize(256, 256).webp({ quality: 90 }).toFile(path.join(site, 'icon-256.webp'))
fs.copyFileSync(path.join(brand, 'mark-256.png'), path.join(brand, 'apple-touch-icon.png'))

const wordmark = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="200" viewBox="0 0 860 200">
  <rect width="860" height="200" fill="none"/>
  <text x="0" y="94" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="76" fill="#f0f9ff">ARCTIC DRIVE</text>
  <text x="4" y="150" font-family="Verdana, Arial, sans-serif" font-weight="700" letter-spacing="14" font-size="30" fill="#7dd3fc">WIKI</text>
  <rect x="4" y="170" width="180" height="8" rx="4" fill="#f97316"/>
</svg>`
fs.writeFileSync(path.join(brand, 'logo-text.svg'), wordmark)
await sharp(Buffer.from(wordmark)).webp({ quality: 90 }).toFile(path.join(site, 'logo-text.webp'))
await sharp(Buffer.from(wordmark)).resize(640, 149).webp({ quality: 90 }).toFile(path.join(site, 'logo-full.webp'))

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#06111f" stop-opacity=".96"/>
      <stop offset=".62" stop-color="#06111f" stop-opacity=".72"/>
      <stop offset="1" stop-color="#06111f" stop-opacity=".28"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="0" y="0" width="14" height="630" fill="#7dd3fc"/>
  <text x="72" y="196" font-family="Verdana, Arial, sans-serif" font-weight="700" letter-spacing="10" font-size="26" fill="#7dd3fc">ARCTICDRIVES.WIKI</text>
  <text x="68" y="318" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="86" fill="#f0f9ff">ARCTIC DRIVE</text>
  <text x="72" y="386" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="54" fill="#f97316">FIELD GUIDE</text>
  <text x="74" y="462" font-family="Verdana, Arial, sans-serif" font-size="28" fill="#c7ddea">Hauling, repairs, base vehicles and 1-4 player co-op.</text>
  <rect x="74" y="506" width="260" height="8" rx="4" fill="#7dd3fc"/>
</svg>`
await sharp(path.join(shots, 's18.jpg'))
  .resize(1200, 630, { fit: 'cover' })
  .composite([{ input: Buffer.from(og) }])
  .webp({ quality: 86 })
  .toFile(path.join(site, 'og-default.webp'))
await sharp(path.join(shots, 's18.jpg'))
  .resize(1200, 630, { fit: 'cover' })
  .composite([{ input: Buffer.from(og) }])
  .png()
  .toFile(path.join(brand, 'og-default.png'))

await sharp(path.join(shots, 's29.jpg')).resize(1920, 1080, { fit: 'cover' }).webp({ quality: 82 }).toFile(path.join(out, 'hero-turbines.webp'))

const pairs = [
  ['first-20-pickup', 's00'], ['first-20-unload', 's01'],
  ['hauling-road', 's23'], ['hauling-crate', 's09'],
  ['repair-garage', 's21'], ['repair-workshop', 's28'],
  ['crafting-bench', 's02'], ['crafting-quonset', 's20'],
  ['base-camper', 's03'], ['base-night', 's22'],
  ['route-map', 's10'], ['route-gas', 's27'],
  ['coop-camp', 's14'], ['coop-cab', 's06'],
  ['ea-turbines', 's29'], ['ea-plane', 's32'],
  ['specs-dash', 's12'], ['specs-whiteout', 's33'],
  ['faq-figure', 's07'], ['faq-fuselage', 's31'],
]
for (const [name, src] of pairs) {
  await sharp(path.join(shots, `${src}.jpg`))
    .resize(1600, 900, { fit: 'cover' })
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(out, `${name}.webp`))
}
console.log('brand + images done:', pairs.length + 1)
