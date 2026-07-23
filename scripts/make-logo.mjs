// Generate the WIZI logo PNGs (Google consent screen wants 120x120, ≤1MB).
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const svg = `
<svg width="512" height="512" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#5BE9FF"/>
      <stop offset="50%" stop-color="#00E0FF"/>
      <stop offset="100%" stop-color="#7A5BFF"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="18" fill="url(#g)"/>
  <path d="M14 22 L22 46 L32 30 L42 46 L50 22"
        stroke="#031018" stroke-width="5" stroke-linecap="round"
        stroke-linejoin="round" fill="none"/>
</svg>`;

const outDir = 'C:/Users/97252/Downloads/WIZI ASSETS';
mkdirSync(outDir, { recursive: true });

const buf = Buffer.from(svg);
await sharp(buf).resize(120, 120).png().toFile(`${outDir}/wizi-logo-120.png`);
await sharp(buf).resize(512, 512).png().toFile(`${outDir}/wizi-logo-512.png`);
console.log('DONE:', outDir);
