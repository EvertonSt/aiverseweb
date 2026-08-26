import type { APIRoute } from 'astro';
import { SITE } from '@/lib/site';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d1120"/>
      <stop offset="100%" stop-color="#171d33"/>
    </linearGradient>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#39c4d8"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1050" cy="80" r="260" fill="url(#a)" opacity="0.08"/>
  <circle cx="120" cy="580" r="220" fill="url(#a)" opacity="0.07"/>
  <rect x="80" y="150" width="56" height="56" rx="14" fill="url(#a)" opacity="0.2"/>
  <rect x="80" y="150" width="56" height="56" rx="14" fill="none" stroke="url(#a)" stroke-width="3"/>
  <circle cx="108" cy="166" r="6" fill="#39c4d8"/>
  <circle cx="96" cy="192" r="6" fill="#8b5cf6"/>
  <circle cx="120" cy="192" r="6" fill="url(#a)"/>
  <path d="M108 172v8m0 0-8 5m8-5 8 5" stroke="#39c4d8" stroke-width="3" stroke-linecap="round"/>
  <text x="80" y="300" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" fill="#f2f5ff">AIVerse<tspan fill="#39c4d8">Web</tspan></text>
  <text x="80" y="370" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="600" fill="#c9d2e8">Own your intelligence.</text>
  <text x="80" y="425" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#8b95b5">Local AI · Models · Tools · The money math</text>
  <rect x="80" y="470" width="240" height="8" rx="4" fill="url(#a)"/>
</svg>`;

export const GET: APIRoute = async () => {
  try {
    const sharp = (await import('sharp')).default;
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    return new Response(new Uint8Array(png), {
      headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' },
    });
  } catch {
    return new Response(svg, {
      headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=86400' },
    });
  }
};
