// Renders the default Open Graph image (public/og.png, 1200×630) from SVG with sharp.
// Usage: node scripts/make-og.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const font = (f) => readFileSync(`node_modules/@fontsource/manrope/files/manrope-latin-${f}-normal.woff2`).toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <style>
      @font-face { font-family: M; font-weight: 300; src: url(data:font/woff2;base64,${font(300)}) format('woff2'); }
      @font-face { font-family: M; font-weight: 200; src: url(data:font/woff2;base64,${font(200)}) format('woff2'); }
    </style>
    <radialGradient id="glow" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#161C26"/><stop offset="1" stop-color="#0C0F14"/></radialGradient>
    <linearGradient id="spec" x1="0" x2="1"><stop offset="0" stop-color="#6FD3FF"/><stop offset=".28" stop-color="#B79CFF"/><stop offset=".52" stop-color="#FF8FC0"/><stop offset=".76" stop-color="#FFB98F"/><stop offset="1" stop-color="#F2E28A"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <text x="600" y="300" text-anchor="middle" font-family="M, sans-serif" font-weight="300" font-size="92" letter-spacing="22" fill="url(#spec)">FULLSPECTRA</text>
  <text x="600" y="380" text-anchor="middle" font-family="M, sans-serif" font-weight="300" font-size="34" fill="#A9B1C0">All the music software, easy to find.</text>
  <rect x="420" y="450" width="360" height="2" rx="1" fill="url(#spec)" opacity=".5"/>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('wrote public/og.png');
