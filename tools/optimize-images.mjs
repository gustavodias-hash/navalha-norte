// Builds AVIF, WebP and JPEG (fallback) in 3 widths from the raw photos in tools/raw/.
// Usage: cd tools && npm install && npm run images
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const RAW = 'raw';
const OUT = '../public/img';

// Pexels id -> local name, widths and optional crop (width/height ratio)
// All the photos are from the same session, in one barbershop, so the page looks like a real place.
// crop: crop box in fractions of the photo ({ left, top, width, height }), to frame it or to leave someone out
// grade: light grade towards the house palette (darker and warmer), with the given brightness
// A changed photo gets a new name: /img/* is served with a one-year immutable cache.
// Photos that are not in raw/ are skipped, so one photo can be rebuilt alone.
const PHOTOS = [
  { id: '7697481', name: 'hero-barbeiro', widths: [480, 800, 1200], crop: { left: 0.285, top: 0, width: 0.5333, height: 1 }, grade: 0.88 },
  { id: '7697644', name: 'maquina-espelho', widths: [480, 800, 1280], crop: { left: 0.195, top: 0, width: 0.76, height: 1 }, grade: 0.9 },
  { id: '7697709', name: 'cadeira-bancada', widths: [480, 800, 1280], grade: 0.95 },
  { id: '7697679', name: 'tesoura-barba', widths: [480, 800, 1280], grade: 0.95 },
  { id: '7697441', name: 'navalha-lateral', widths: [480, 800, 1280], crop: { left: 0.16, top: 0, width: 0.72, height: 1 }, grade: 0.86 },
  { id: '7697661', name: 'pente-perfil', widths: [480, 800, 1280], crop: { left: 0.1, top: 0, width: 0.75, height: 1 }, grade: 0.86 },
  { id: '7697490', name: 'navalha-tesoura', widths: [480, 800, 1280] },
  { id: '7697280', name: 'tesoura-volume', widths: [480, 800, 1280] },
  { id: '7697443', name: 'barbeiro-salao', widths: [480, 800, 1280], crop: { left: 0.05, top: 0, width: 0.76, height: 1 }, grade: 0.88 },
];

await fs.mkdir(OUT, { recursive: true });
const manifest = JSON.parse(await fs.readFile('image-manifest.json', 'utf8'));
for (const name of Object.keys(manifest)) if (!PHOTOS.some((p) => p.name === name)) delete manifest[name];

for (const p of PHOTOS) {
  const raw = path.join(RAW, `${p.id}.jpg`);
  if (!(await fs.stat(raw).catch(() => null))) {
    console.log(`${p.name}: raw/${p.id}.jpg not found, skipped`);
    continue;
  }
  let base = sharp(raw).rotate();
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
