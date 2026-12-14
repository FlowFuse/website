// Christmas wrapping-paper tiles for the Gift of the Fix present, as SVG data URIs.
// Each industry has its own paper with a festive take on its work: cars bringing the tree
// home, reindeer on rocket packs, gingerbread brickworks, fairy lights strung between
// pylons, and robot arms in Santa hats. Each tile repeats seamlessly; the background
// colour comes from the industry's wrap.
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

// ── Industry motifs: each drawn around (0, 0), about 60 x 44 ──

// Automotive: a round little car with a red nose up front, bringing the tree home on its roof
function christmasCar (x: number, y: number, s: number, flip = false) {
  const line = '#5E0A12'
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" stroke-linejoin="round">
    <rect x="-14" y="-24.5" width="4" height="3.5" rx="1" fill="#7A4A22"/>
    <path d="M-10 -20 L-10 -30 L-4 -26.5 L-3 -30 L3 -25.5 L4 -28 L15 -21.5 L15 -20 Z" fill="#2F7D4A" stroke="#1D5733" stroke-width="1"/>
    <path d="M-5 -20 V-27.5 M7 -20 V-25" stroke="#E8C46A" stroke-width="1.6"/>
    <path d="M-31 6 V-1 C-31 -6 -28 -8 -24 -8 H-17 C-14 -17 -9 -20 0 -20 H7 C14 -20 18 -16 21 -8 H26 C30 -8 33 -5 33 -1 V6 Z" fill="#F7EFE2" stroke="${line}" stroke-width="1.3"/>
    <path d="M-13 -9 C-11 -15 -7 -17 -1 -17 V-9 Z M3 -17 H7 C11 -17 14 -14 16.5 -9 H3 Z" fill="#9FC9E0" stroke="${line}" stroke-width="1"/>
    <path d="M-31 0 H33" stroke="#E8C46A" stroke-width="2.4"/>
    <circle cx="30" cy="-4" r="2.2" fill="#F6D778"/>
    <circle cx="35" cy="1" r="6" fill="#FF3B3B" opacity=".25"/><circle cx="35" cy="1" r="3.4" fill="#FF3B3B" stroke="${line}" stroke-width="1"/>
    <circle cx="-19" cy="6" r="6.5" fill="#2A0A0D"/><circle cx="-19" cy="6" r="2.6" fill="#E8C46A"/>
    <circle cx="21" cy="6" r="6.5" fill="#2A0A0D"/><circle cx="21" cy="6" r="2.6" fill="#E8C46A"/>
  </g>`
}

// Aviation and aerospace: a reindeer flying on a rocket pack, scarf streaming, red nose lit
function rocketReindeer (x: number, y: number, s: number) {
  const fur = '#B06F3C', dark = '#6E3E1C'
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-17 -11 L-36 -14 L-30 -11 L-37 -7.5 Z" fill="#F29E38"/><path d="M-17 -11 L-28 -12.5 L-25 -11 L-29 -9 Z" fill="#FFF1B8"/>
    <path d="M-17 -16 H-2 C2 -16 4 -13.5 4 -11 C4 -8.5 2 -6 -2 -6 H-17 Z" fill="#DCE3EC" stroke="#7C8899" stroke-width="1"/>
    <path d="M-12 -16 V-6 M-7 -16 V-6" stroke="#D7263D" stroke-width="1.6"/>
    <path d="M-17 -16 L-21 -19 V-13 Z M-17 -6 L-21 -3 V-9 Z" fill="#D7263D"/>
    <path d="M-9 5 C-12 9 -16 11 -20 11 M-4 6 C-6 10 -10 13 -13 14" stroke="${dark}" stroke-width="3" fill="none"/>
    <path d="M8 5 C12 7 14 11 17 11 M12 3 C16 4 19 7 22 7" stroke="${dark}" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="0" rx="15" ry="8.5" fill="${fur}"/>
    <path d="M-10 4 C-4 8 6 8 11 3" stroke="#E7C9A2" stroke-width="3" fill="none"/>
    <path d="M-14 -3 L-20 -6 L-17 1 Z" fill="#F7EFE2"/>
    <path d="M9 -5 C12 -10 15 -13 18 -14 L22 -9 C18 -7 15 -3 13 1 Z" fill="${fur}"/>
    <path d="M10 -6 C14 -4 17 -6 19 -9 L21 -5 C18 -2 13 -1 10 -2 Z" fill="#D7263D"/><path d="M11 -3 L4 2 L7 -4 Z" fill="#D7263D"/>
    <ellipse cx="21" cy="-13.5" rx="6" ry="4.8" fill="${fur}"/><ellipse cx="26.5" cy="-12" rx="4.2" ry="3.2" fill="#C98B55"/>
    <circle cx="31" cy="-12" r="5.5" fill="#FF3B3B" opacity=".25"/><circle cx="30.5" cy="-12" r="2.8" fill="#FF3B3B"/>
    <circle cx="21" cy="-15" r="1.2" fill="#1A0E06"/>
    <path d="M17.5 -17 L15 -19.5 L17.5 -19.5 Z" fill="${dark}"/>
    <g fill="none" stroke="#EAD6B0" stroke-width="2">
      <path d="M19 -18 C17 -22 15 -24 13 -27 M16 -22.5 L11 -23.5 M16.5 -24.5 L18.5 -28.5"/><path d="M22 -18 C22.5 -22 23 -24 24 -28 M22.7 -23 L27 -25"/>
    </g>
  </g>`
}

// Building materials: a gingerbread house built brick by brick, iced and lit
function gingerbreadHouse (x: number, y: number, s: number) {
  const bricks = [-1, 5, 11].map((by, i) => `<path d="M-16 ${by} H16" /><path d="${[-8, 0, 8].map(bx => `M${bx + (i % 2 ? 4 : 0)} ${by} V${by + 6}`).join(' ')}"/>`).join('')
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="7" y="-22" width="6" height="10" fill="#B5713A"/><rect x="6" y="-24" width="8" height="3" rx="1.5" fill="#FFFFFF"/>
    <rect x="-16" y="-5" width="32" height="23" fill="#B5713A"/>
    <g stroke="#8A5226" stroke-width=".9" fill="none">${bricks}</g>
    <path d="M-22 -4 L0 -23 L22 -4 Z" fill="#7A4420"/>
    <path d="M-22 -4 L0 -23 L22 -4" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-6 -18 L0 -23.5 L6 -18 Q3 -15.5 1 -17.5 Q-1 -15 -3 -17.5 Q-5 -15.5 -6 -18 Z" fill="#FFFFFF"/>
    <path d="M-20 -4 Q-17 0 -14 -4 Q-11 0 -8 -4 Q-5 0 -2 -4 Q1 0 4 -4 Q7 0 10 -4 Q13 0 16 -4 Q19 0 20 -4" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
    <circle cx="-8" cy="-11" r="1.8" fill="#D7263D"/><circle cx="0" cy="-16" r="1.8" fill="#2F7D4A"/><circle cx="8" cy="-11" r="1.8" fill="#E8C46A"/>
    <path d="M-5 18 V9 A5 5 0 0 1 5 9 V18 Z" fill="#5A2E12" stroke="#FFFFFF" stroke-width="1.4"/>
    <rect x="7" y="1" width="7" height="7" fill="#F6D778" stroke="#FFFFFF" stroke-width="1.4"/><path d="M10.5 1 V8 M7 4.5 H14" stroke="#FFFFFF" stroke-width="1"/>
    <rect x="-14" y="1" width="7" height="7" fill="#F6D778" stroke="#FFFFFF" stroke-width="1.4"/><path d="M-10.5 1 V8 M-14 4.5 H-7" stroke="#FFFFFF" stroke-width="1"/>
  </g>`
}

// Energy and utilities: a pylon with fairy lights strung along its lines, and a wind turbine
function bulbs (pts: [number, number][]) {
  const cols = ['#FF4D5E', '#F6D778', '#5FD38D', '#6EC1FF', '#FFFFFF']
  return pts.map(([bx, by], i) => `<circle cx="${bx.toFixed(1)}" cy="${(by + 3.6).toFixed(1)}" r="6.5" fill="${cols[i % 5]}" opacity=".22"/><ellipse cx="${bx.toFixed(1)}" cy="${(by + 3.6).toFixed(1)}" rx="2.6" ry="3.4" fill="${cols[i % 5]}"/><rect x="${(bx - 1.4).toFixed(1)}" y="${(by - 0.4).toFixed(1)}" width="2.8" height="1.8" rx=".5" fill="#22374A"/>`).join('')
}
function quadPoints (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, n: number): [number, number][] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / (n + 1)
    return [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1] as [number, number]
  })
}
function pylon (x: number, y: number, c: string) {
  return `<g transform="translate(${x} ${y})" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-11 60 L-3 0 L0 -8 L3 0 L11 60" stroke-width="2.2"/>
    <path d="M-16 6 H16 M-20 18 H20" stroke-width="2.2"/>
    <path d="M-3 6 L7 18 M3 6 L-7 18 M-6 18 L8.5 36 M6 18 L-8.5 36 M-8.5 36 L10 60 M8.5 36 L-10 60" stroke-width="1.3"/>
    <path d="M-16 6 V9 M16 6 V9 M-20 18 V21 M20 18 V21" stroke-width="2.6"/>
  </g>`
}
function turbine (x: number, y: number, c: string) {
  const blade = 'M0 -2 C2 -8 2 -16 0 -24 C-1.5 -16 -1.5 -8 0 -2 Z'
  return `<g transform="translate(${x} ${y})" fill="${c}">
    <path d="M-1.2 0 L-2.2 36 H2.2 L1.2 0 Z"/>
    <path d="${blade}"/><path d="${blade}" transform="rotate(120)"/><path d="${blade}" transform="rotate(240)"/>
    <circle r="2.6"/>
  </g>`
}

// Industrial machinery: a robot arm in a Santa hat, wrapping presents
function robotElf (x: number, y: number, s: number) {
  const arm = '#F2A93B', joint = '#3B2A1E', line = '#7A4A12'
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">
    <rect x="-17" y="17" width="30" height="6" rx="2" fill="#4A3426"/>
    <path d="M-10 17 L-7 8 H3 L6 17 Z" fill="${arm}" stroke="${line}" stroke-width="1"/>
    <path d="M-2 10 L-11 -7" stroke="${line}" stroke-width="9"/><path d="M-2 10 L-11 -7" stroke="${arm}" stroke-width="7"/>
    <path d="M-11 -7 L8 -14" stroke="${line}" stroke-width="8"/><path d="M-11 -7 L8 -14" stroke="${arm}" stroke-width="6"/>
    <circle cx="-2" cy="10" r="4.6" fill="${joint}"/><circle cx="-2" cy="10" r="1.8" fill="${arm}"/>
    <circle cx="-11" cy="-7" r="5" fill="${joint}"/><circle cx="-11" cy="-7" r="2" fill="${arm}"/>
    <circle cx="8" cy="-14" r="3.6" fill="${joint}"/>
    <path d="M10 -16 L15 -19 M10 -12 L15 -9" stroke="${joint}" stroke-width="2.8"/>
    <rect x="15" y="-21" width="13" height="13" rx="1.2" fill="#2F7D4A" stroke="#1D5733" stroke-width="1"/>
    <path d="M21.5 -21 V-8 M15 -14.5 H28" stroke="#F6D778" stroke-width="2.2"/>
    <path d="M19 -21 Q21.5 -26 21.5 -21 Q22 -26 24 -21" fill="none" stroke="#F6D778" stroke-width="1.6"/>
    <path d="M-17 -10 L-5 -10 Q-9 -22 -18 -21 Z" fill="#E0283B"/>
    <rect x="-18.5" y="-12" width="15" height="4" rx="2" fill="#FFFFFF"/><circle cx="-18.5" cy="-21" r="2.6" fill="#FFFFFF"/>
  </g>`
}
function gear (x: number, y: number, r: number, c: string) {
  const teeth = Array.from({ length: 8 }, (_, i) => `<rect x="${-r * 0.22}" y="${-r * 1.28}" width="${r * 0.44}" height="${r * 0.5}" rx="${r * 0.08}" transform="rotate(${i * 45})"/>`).join('')
  return `<g transform="translate(${x} ${y})" fill="${c}">${teeth}<circle r="${r}"/><circle r="${r * 0.42}" fill="#6E1423"/></g>`
}

export function wrapTile (pattern: WrapPattern, base: string, ink: string, accent: string): { image: string, size: string } {
  const tile = (size: number, body: string) => ({
    size: `${size}px ${size}px`,
    image: enc(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${base}"/>${body}</svg>`),
  })
  const dots = (pts: [number, number, number][], c: string, o = 0.8) => pts.map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="${c}" opacity="${o}"/>`).join('')
  switch (pattern) {
    case 'christmas-cars':
      return tile(120, `${christmasCar(36, 40, 0.88)}${christmasCar(86, 96, 0.7, true)}
        ${dots([[80, 20, 1.6], [102, 48, 1.2], [14, 80, 1.5], [46, 104, 1.2], [60, 64, 1]], ink)}
        ${star(104, 24, 4, accent)}${star(18, 108, 3.2, accent)}`)
    case 'rocket-reindeer':
      return tile(128, `${rocketReindeer(56, 40, 0.95)}${rocketReindeer(80, 100, 0.7)}
        ${star(110, 18, 4.6, ink)}${star(18, 84, 3.6, ink)}${star(116, 70, 2.6, ink)}
        ${dots([[20, 18, 1.2], [96, 56, 1], [44, 76, 1.2], [118, 112, 1], [10, 120, 1]], accent)}`)
    case 'gingerbread':
      return tile(120, `${gingerbreadHouse(32, 34, 0.95)}${gingerbreadHouse(90, 92, 0.75)}
        ${dots([[76, 14, 1.8], [104, 40, 1.4], [62, 60, 1.2], [14, 76, 1.6], [40, 98, 1.3], [114, 112, 1]], '#FFFFFF', 0.75)}
        ${holly(96, 30, 10, '#2F7D4A', '#D7263D').replace('<g ', '<g opacity=".9" ')}`)
    case 'pylon-lights': {
      // The lines meet the tile's left and right edges at the same height, so the lights run on unbroken from tile to tile
      const lines = `<g stroke="#9DB6C9" stroke-width="1.1" fill="none">
        <path d="M0 30 Q12 38 24 29"/><path d="M56 29 Q88 42 120 30"/><path d="M0 44 Q10 50 20 41"/><path d="M60 41 Q90 54 120 44"/>
      </g>`
      const lights = bulbs([
        ...quadPoints(0, 30, 12, 38, 24, 29, 1), ...quadPoints(56, 29, 88, 42, 120, 30, 4),
        ...quadPoints(0, 44, 10, 50, 20, 41, 1), ...quadPoints(60, 41, 90, 54, 120, 44, 4),
      ])
      return tile(120, `${lines}${pylon(40, 23, ink)}${lights}${turbine(92, 86, ink)}
        ${snowflake(16, 100, 6.5, accent)}${snowflake(64, 108, 4.5, accent)}
        ${dots([[100, 12, 1.4], [78, 20, 1], [10, 12, 1.2], [112, 112, 1.2], [36, 112, 1]], ink)}`)
    }
    case 'robot-elves':
    default:
      return tile(120, `${robotElf(34, 38, 0.95)}${robotElf(88, 94, 0.72)}
        ${gear(100, 26, 6.5, '#E8C46A').replace('<g ', '<g opacity=".55" ')}${gear(16, 92, 5, '#E8C46A').replace('<g ', '<g opacity=".55" ')}
        ${dots([[64, 16, 1.4], [62, 64, 1.2], [112, 64, 1.4], [40, 108, 1.2]], '#F7EFE2', 0.6)}`)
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
