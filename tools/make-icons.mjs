// Gera og.jpg (a partir da captura de og.html) e os ícones PNG a partir do favicon.svg.
import sharp from 'sharp';
await sharp('og-source.png').resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile('../public/og.jpg');
const svg = await import('node:fs').then((fs) => fs.readFileSync('../public/favicon.svg'));
for (const [size, name] of [[180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
  await sharp(svg, { density: 72 * (size / 64) * 1.2 })
    .resize(size, size)
    .flatten({ background: '#1c1612' })
    .png({ compressionLevel: 9, palette: true })
    .toFile(`../public/${name}`);
}
console.log('ok');
