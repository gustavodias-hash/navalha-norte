// Builds AVIF, WebP and JPEG (fallback) in 3 widths from the raw photos in tools/raw/.
// Usage: cd tools && npm install && npm run images
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const RAW = 'raw';
const OUT = '../public/img';

// Pexels id -> local name, widths and optional crop (width/height ratio)
// crop: crop box in fractions of the photo ({ left, top, width, height }), to remove brands and signage
// grade: light grade towards the house palette (darker and warmer), with the given brightness
// A changed photo gets a new name: /img/* is served with a one-year immutable cache.
const PHOTOS = [
  { id: '2521978', name: 'hero-navalha', widths: [480, 800, 1200], ratio: 4 / 5, focusY: 0.12 },
  { id: '3356174', name: 'maquina-degrade', widths: [480, 800, 1280], grade: 0.84 },
  { id: '7697709', name: 'cadeira-bancada', widths: [480, 800, 1280], grade: 0.95 },
  { id: '3654937', name: 'navalha-antiga', widths: [480, 800, 1280] },
  { id: '5584458', name: 'tesoura-pente', widths: [480, 800, 1280] },
  { id: '19287846', name: 'barba-navalha', widths: [480, 800, 1280] },
  { id: '7697490', name: 'navalha-tesoura', widths: [480, 800, 1280] },
  { id: '7697280', name: 'tesoura-volume', widths: [480, 800, 1280] },
  { id: '3992850', name: 'cadeiras-couro', widths: [480, 800, 1280], grade: 0.93 },
];

await fs.mkdir(OUT, { recursive: true });
const manifest = {};

for (const p of PHOTOS) {
  let base = sharp(path.join(RAW, `${p.id}.jpg`)).rotate();
  const meta = await base.metadata();
  let { width, height } = meta;
  if (p.crop) {
    const box = {
      left: Math.round(width * p.crop.left),
      top: Math.round(height * p.crop.top),
      width: Math.round(width * p.crop.width),
      height: Math.round(height * p.crop.height),
    };
    base = base.extract(box);
    ({ width, height } = box);
  }
  if (p.grade) {
    // less blue, a touch more red and restrained brightness, so the photos sit well with the charcoal and copper
    base = base.modulate({ brightness: p.grade, saturation: 0.92 }).linear([1.03, 1, 0.9], [0, 0, 0]);
  }
  if (p.ratio) {
    const h = Math.round(width / p.ratio);
    const top = Math.round((height - h) * (p.focusY ?? 0.5) / ((height - h) ? 1 : 1));
    base = base.extract({ left: 0, top: Math.min(top, height - h), width, height: h });
    height = h;
  }
  const buf = await base.toBuffer();
  manifest[p.name] = { w: width, h: height, widths: p.widths };
  for (const w of p.widths) {
    const r = sharp(buf).resize({ width: w });
    await r.clone().avif({ quality: 50, effort: 6, tune: 'ssim' }).toFile(`${OUT}/${p.name}-${w}.avif`);
    await r.clone().webp({ quality: 72, effort: 6 }).toFile(`${OUT}/${p.name}-${w}.webp`);
    await r.clone().jpeg({ quality: 74, mozjpeg: true, progressive: true }).toFile(`${OUT}/${p.name}-${w}.jpg`);
  }
  console.log(p.name, width, height);
}
await fs.writeFile('image-manifest.json', JSON.stringify(manifest, null, 2));
