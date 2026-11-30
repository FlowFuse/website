// Christmas wrapping-paper tiles for the Gift of the Fix present, as SVG data URIs.
// Each tile repeats seamlessly; colours come from the industry's wrap.
import type { WrapPattern } from './gift-of-the-fix'

const enc = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}")`

function snowflake (cx: number, cy: number, r: number, c: string) {
  let arms = ''
  for (let a = 0; a < 6; a++) {
    const t = (a * Math.PI) / 3
    const x = cx + r * Math.cos(t), y = cy + r * Math.sin(t)
    const bx = cx + r * 0.55 * Math.cos(t), by = cy + r * 0.55 * Math.sin(t)
    const s = r * 0.3
    arms += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`
    arms += `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + s * Math.cos(t + 0.7)).toFixed(1)}" y2="${(by + s * Math.sin(t + 0.7)).toFixed(1)}"/>`
    arms += `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx + s * Math.cos(t - 0.7)).toFixed(1)}" y2="${(by + s * Math.sin(t - 0.7)).toFixed(1)}"/>`
  }
  return `<g stroke="${c}" stroke-width="${(r / 7).toFixed(1)}" stroke-linecap="round">${arms}</g>`
}

function star (cx: number, cy: number, r: number, c: string) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.42 : r
    const t = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${(cx + rr * Math.cos(t)).toFixed(1)},${(cy + rr * Math.sin(t)).toFixed(1)}`)
  }
  return `<polygon points="${pts.join(' ')}" fill="${c}"/>`
}

function holly (cx: number, cy: number, rot: number, leaf: string, berry: string) {
  const leafPath = 'M0 0 C6 -4 10 -3 14 -8 C15 -4 19 -3 22 -5 C21 -1 24 2 28 2 C22 6 18 5 14 8 C11 5 6 6 0 0 Z'
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <path d="${leafPath}" fill="${leaf}"/>
    <path d="${leafPath}" fill="${leaf}" transform="scale(-1 1)"/>
    <circle cx="-3" cy="-4" r="3.6" fill="${berry}"/><circle cx="3" cy="-5" r="3.6" fill="${berry}"/><circle cx="0" cy="1" r="3.6" fill="${berry}"/>
  </g>`
}

export function wrapTile (pattern: WrapPattern, base: string, ink: string, accent: string): { image: string, size: string } {
  switch (pattern) {
    case 'candy':
      return {
        size: '36px 36px',
        image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
          <rect width="36" height="36" fill="${base}"/>
          <path d="M-9 9 L9 -9 M0 36 L36 0 M27 45 L45 27" stroke="${ink}" stroke-width="8"/>
          <path d="M-9 17 L17 -9 M8 44 L44 8" stroke="${accent}" stroke-width="2"/>
        </svg>`),
      }
    case 'stars':
      return {
        size: '64px 64px',
        image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
          <rect width="64" height="64" fill="${base}"/>
          ${star(16, 16, 8, ink)}${star(48, 46, 6, ink)}
          <circle cx="46" cy="14" r="1.6" fill="${accent}"/><circle cx="12" cy="48" r="1.4" fill="${accent}"/><circle cx="32" cy="32" r="1" fill="${accent}"/>
        </svg>`),
      }
    case 'plaid':
      return {
        size: '48px 48px',
        image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
          <rect width="48" height="48" fill="${base}"/>
          <rect x="0" y="16" width="48" height="16" fill="${ink}" opacity=".55"/>
          <rect x="16" y="0" width="16" height="48" fill="${ink}" opacity=".55"/>
          <rect x="0" y="23" width="48" height="2" fill="${accent}"/>
          <rect x="23" y="0" width="2" height="48" fill="${accent}"/>
          <rect x="0" y="5" width="48" height="1" fill="#000" opacity=".25"/><rect x="5" y="0" width="1" height="48" fill="#000" opacity=".25"/>
        </svg>`),
      }
    case 'snowflakes':
      return {
        size: '72px 72px',
        image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">
          <rect width="72" height="72" fill="${base}"/>
          ${snowflake(18, 18, 11, ink)}${snowflake(54, 52, 8, accent)}
          <circle cx="54" cy="16" r="1.8" fill="${ink}"/><circle cx="16" cy="56" r="1.5" fill="${accent}"/>
        </svg>`),
      }
    case 'holly':
    default:
      return {
        size: '80px 80px',
        image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
          <rect width="80" height="80" fill="${base}"/>
          ${holly(20, 22, -15, ink, accent)}${holly(60, 60, 20, ink, accent)}
          <circle cx="60" cy="18" r="1.6" fill="#F7EFE2" opacity=".7"/><circle cx="18" cy="62" r="1.6" fill="#F7EFE2" opacity=".7"/>
        </svg>`),
      }
  }
}

// Plain brown kraft paper for the present before an industry is picked.
export const KRAFT = {
  size: '120px 120px',
  image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <rect width="120" height="120" fill="#B98B5E"/>
    <path d="M0 30 Q30 26 60 32 T120 28 M0 80 Q40 84 70 78 T120 82" stroke="#A67A4F" stroke-width="1.2" fill="none" opacity=".6"/>
    <circle cx="20" cy="60" r="1" fill="#8C6440"/><circle cx="90" cy="14" r="1" fill="#8C6440"/><circle cx="70" cy="104" r="1" fill="#8C6440"/>
  </svg>`),
}

// Holly sprig used as a corner ornament on the card and in the PDF preview.
export function hollySprigSvg (size = 90) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-45 -45 90 90">
    ${holly(-10, 4, -30, '#2F7D4A', '#C8102E')}
    ${holly(12, -6, 35, '#245F39', '#C8102E')}
  </svg>`
}
