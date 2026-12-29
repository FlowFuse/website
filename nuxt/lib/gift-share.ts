// Social sharing for the Gift of the Fix: the public link a visitor posts, the share
// intents for LinkedIn, Facebook and X, and a 1200 x 627 image of their present they can
// download and attach to a post.
//
// The public link points at /gift/<industry>/<use case>/, a prerendered page with its own
// preview card (pages/gift/[industry]/[useCase].vue), so the post shows the right present
// before anyone clicks. It carries the visitor's numbers but never their name or company,
// because a social post is public.
import { fmtMoney, industryOf, useCaseOf, type GiftInput, type GiftResult } from './gift-of-the-fix'

export const SITE = 'https://flowfuse.com'
export type Network = 'linkedin' | 'facebook' | 'x'

export function publicShareUrl (g: GiftInput, network?: Network) {
  const q = new URLSearchParams({
    e: String(g.engineers), l: String(g.lines), s: String(g.sites), c: String(g.costPerHour), open: '1',
  })
  if (network) {
    q.set('utm_source', network)
    q.set('utm_medium', 'social')
    q.set('utm_campaign', 'gift-of-the-fix')
  }
  return `${SITE}/gift/${g.industry}/${g.useCase}/?${q}`
}

export function shareText (g: GiftInput, r: GiftResult) {
  const uc = useCaseOf(g.useCase)!
  return `I wrapped a Gift of the Fix from FlowFuse: ${uc.label} is worth an estimated ${fmtMoney(r.total)} a year to us. Wrap your own:`
}

export function shareIntent (network: Network, g: GiftInput, r: GiftResult) {
  const url = encodeURIComponent(publicShareUrl(g, network))
  const text = encodeURIComponent(shareText(g, r))
  if (network === 'linkedin') return `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
  if (network === 'facebook') return `https://www.facebook.com/sharer/sharer.php?u=${url}`
  return `https://twitter.com/intent/tweet?text=${text}&url=${url}&via=FlowFuseinc`
}

// ── The share image ──
const CREAM = '#FBF6EC', INK = '#2A1A10', MUTED = '#6B5A4A', RED = '#A3121F', GOLD = '#C9A13B', GREEN = '#1F4D33'

function present (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, base: string, ribbon: string) {
  const lidH = h * 0.2
  // Box and lid
  ctx.fillStyle = base
  ctx.fillRect(x, y + lidH, w, h - lidH)
  ctx.fillRect(x - 10, y, w + 20, lidH)
  ctx.fillStyle = 'rgb(0 0 0 / .18)'
  ctx.fillRect(x, y + lidH, w, 10)
  // Ribbon
  ctx.fillStyle = ribbon
  ctx.fillRect(x + w / 2 - 16, y, 32, h)
  ctx.fillRect(x - 10, y + lidH * 0.32, w + 20, lidH * 0.36)
  // Bow
  const bx = x + w / 2, by = y - 4
  ctx.lineWidth = 16
  ctx.strokeStyle = ribbon
  for (const dir of [-1, 1]) {
    ctx.beginPath()
    ctx.ellipse(bx + dir * 40, by - 24, 40, 24, dir * -0.35, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.beginPath(); ctx.arc(bx, by - 8, 16, 0, Math.PI * 2); ctx.fillStyle = ribbon; ctx.fill()
}

function coinHeap (ctx: CanvasRenderingContext2D, cx: number, y: number) {
  const coins: [number, number][] = [[-70, 10], [-35, 0], [0, -8], [35, 0], [70, 10], [-52, -20], [-17, -30], [18, -30], [53, -20], [0, -50]]
  for (const [dx, dy] of coins) {
    const g = ctx.createRadialGradient(cx + dx - 8, y + dy - 6, 2, cx + dx, y + dy, 26)
    g.addColorStop(0, '#FFF6D0'); g.addColorStop(0.45, '#F2C649'); g.addColorStop(1, '#A8741A')
    ctx.beginPath(); ctx.ellipse(cx + dx, y + dy, 28, 14, 0, 0, Math.PI * 2)
    ctx.fillStyle = g; ctx.fill()
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#B98420'; ctx.stroke()
  }
}

export async function makeShareImage (g: GiftInput, r: GiftResult): Promise<Blob> {
  const W = 1200, H = 627
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')!
  const ind = industryOf(g.industry)!, uc = useCaseOf(g.useCase)!

  // Card stock and a double gold border
  ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.strokeRect(24, 24, W - 48, H - 48)
  ctx.lineWidth = 1.5; ctx.strokeRect(36, 36, W - 72, H - 72)

  // The open present: lid tipped back, coins heaped over the rim
  const px = 110, py = 250, pw = 300, ph = 240
  const glow = ctx.createRadialGradient(px + pw / 2, py, 10, px + pw / 2, py, 240)
  glow.addColorStop(0, 'rgb(255 230 150 / .85)'); glow.addColorStop(1, 'rgb(255 230 150 / 0)')
  ctx.fillStyle = glow; ctx.fillRect(px - 70, py - 240, pw + 140, 380)
  ctx.save()
  ctx.translate(px + pw / 2 + 70, py - 66); ctx.rotate(0.5)
  ctx.fillStyle = ind.wrap.base; ctx.fillRect(-120, -22, 240, 44)
  ctx.fillStyle = uc.ribbon; ctx.fillRect(-16, -22, 32, 44)
  ctx.restore()
  coinHeap(ctx, px + pw / 2, py + 6)
  ctx.fillStyle = ind.wrap.base; ctx.fillRect(px, py + 20, pw, ph - 20)
  ctx.fillStyle = 'rgb(0 0 0 / .2)'; ctx.fillRect(px, py + 20, pw, 12)
  ctx.fillStyle = uc.ribbon; ctx.fillRect(px + pw / 2 - 16, py + 20, 32, ph - 20)

  // Words
  const tx = 500
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = RED
  ctx.font = '700 20px Helvetica, Arial, sans-serif'
  ctx.fillText('SEASON’S GREETINGS FROM FLOWFUSE', tx, 118)
  ctx.fillStyle = INK
  ctx.font = 'italic 700 58px Georgia, "Times New Roman", serif'
  ctx.fillText('The Gift of the Fix', tx, 186)
  ctx.fillStyle = MUTED
  ctx.font = '400 26px Helvetica, Arial, sans-serif'
  ctx.fillText(fit(ctx, `${uc.label}`, 640), tx, 250)
  ctx.fillText(fit(ctx, `for ${ind.label}`, 640), tx, 286)
  ctx.fillStyle = RED
  ctx.font = '700 92px Georgia, "Times New Roman", serif'
  ctx.fillText(fmtMoney(r.total), tx, 400)
  ctx.fillStyle = INK
  ctx.font = '400 28px Helvetica, Arial, sans-serif'
  ctx.fillText('an estimated saving every year', tx, 444)
  ctx.fillStyle = GREEN
  ctx.font = '700 24px Helvetica, Arial, sans-serif'
  ctx.fillText('Wrap your own at flowfuse.com/gift-of-the-fix', tx, 540)

  return await new Promise<Blob>((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('toBlob failed')), 'image/png'))
}

function fit (ctx: CanvasRenderingContext2D, s: string, max: number) {
  if (ctx.measureText(s).width <= max) return s
  while (s.length > 4 && ctx.measureText(s + '…').width > max) s = s.slice(0, -1)
  return s + '…'
}

export async function downloadShareImage (g: GiftInput, r: GiftResult) {
  const blob = await makeShareImage(g, r)
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `flowfuse-gift-of-the-fix-${g.industry}-${g.useCase}.png`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
