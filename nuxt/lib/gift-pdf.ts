// Builds the take-away PDF for the Gift of the Fix: a one-page Christmas card with
// the visitor's choices, their estimate, how it was worked out and a booking link.
// jsPDF is imported on click so it never weighs on the page load.
import { ASSUMPTIONS, fmtMoney, multipleLabel, industryOf, useCaseOf, type GiftInput, type GiftResult } from './gift-of-the-fix'

const CREAM = '#FBF6EC'
const INK = '#2A1A10'
const MUTED = '#6B5A4A'
const RED = '#A3121F'
const GREEN = '#1F4D33'
const GOLD = '#C9A13B'
const INDIGO = '#312E81'

// The standard PDF fonts only cover WinAnsi, so swap typographic characters for plain ones.
const clean = (s: string) => s
  .replace(/[‘’]/g, '\'')
  .replace(/[“”]/g, '"')
  .replace(/[–—]/g, '-')
  .replace(/…/g, '...')
  .replace(/×/g, 'x')

export async function downloadGiftPdf (input: GiftInput, result: GiftResult, shareUrl: string) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const W = 210, H = 297, M = 18
  const ind = industryOf(input.industry)!
  const uc = useCaseOf(input.useCase)!

  // Card stock and a double gold border, on every page
  const frame = () => {
    doc.setFillColor(CREAM); doc.rect(0, 0, W, H, 'F')
    doc.setDrawColor(GOLD); doc.setLineWidth(1.2); doc.rect(8, 8, W - 16, H - 16)
    doc.setLineWidth(0.3); doc.rect(11, 11, W - 22, H - 22)
  }
  frame()

  // Holly in two corners
  const holly = (x: number, y: number, flip = 1) => {
    doc.setFillColor(GREEN)
    doc.ellipse(x - 7 * flip, y + 1, 7, 3, 'F')
    doc.ellipse(x + 2 * flip, y - 5, 3, 7, 'F')
    doc.setFillColor('#2F7D4A'); doc.ellipse(x + 6 * flip, y + 3, 6, 2.6, 'F')
    doc.setFillColor(RED)
    doc.circle(x, y, 2, 'F'); doc.circle(x + 3.2 * flip, y + 1.2, 2, 'F'); doc.circle(x + 0.8 * flip, y + 3.4, 2, 'F')
  }
  holly(26, 26, 1)
  holly(W - 26, 26, -1)

  // Heading
  let y = 30
  doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(RED)
  doc.text('FLOWFUSE  -  SEASON\'S GREETINGS', W / 2, y, { align: 'center', charSpace: 0.6 })
  y += 13
  doc.setFont('times', 'bolditalic'); doc.setFontSize(32); doc.setTextColor(INK)
  doc.text('The Gift of the Fix', W / 2, y, { align: 'center' })
  y += 8
  const who = [input.name, input.company].filter(Boolean).join(', ')
  doc.setFont('times', 'italic'); doc.setFontSize(12); doc.setTextColor(MUTED)
  doc.text(clean(who ? `Wrapped for ${who}` : `Wrapped for your ${ind.label} team`), W / 2, y, { align: 'center' })
  y += 5
  doc.setFontSize(9)
  doc.text(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), W / 2, y, { align: 'center' })

  // The present and the headline number
  y += 10
  const bx = M + 8, by = y + 6, bw = 40, bh = 30
  doc.setFillColor(ind.wrap.base); doc.rect(bx, by, bw, bh, 'F')
  doc.rect(bx - 2, by - 8, bw + 4, 8, 'F')
  doc.setFillColor(uc.ribbon)
  doc.rect(bx + bw / 2 - 3, by - 8, 6, bh + 8, 'F')
  doc.rect(bx - 2, by - 5.5, bw + 4, 3, 'F')
  doc.ellipse(bx + bw / 2 - 7, by - 11, 7, 3.5, 'F'); doc.ellipse(bx + bw / 2 + 7, by - 11, 7, 3.5, 'F')
  doc.circle(bx + bw / 2, by - 10, 2.6, 'F')

  const tx = bx + bw + 14
  doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(MUTED)
  doc.text('Fixing it is worth an estimated', tx, y + 6)
  doc.setFont('times', 'bold'); doc.setFontSize(38); doc.setTextColor(RED)
  doc.text(fmtMoney(result.total), tx, y + 21)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(11); doc.setTextColor(MUTED)
  doc.text('a year', tx, y + 28)
  y += 40

  // Three stats
  const stats: [string, string][] = [
    ['Pays for itself in', result.payback],
    ['Return on investment', clean(multipleLabel(result.multiple))],
    ['Engineering hours back', `${result.hoursBack.toLocaleString('en-US')} a year`],
  ]
  const sw = (W - 2 * M) / 3
  stats.forEach(([label, value], i) => {
    const sx = M + i * sw
    doc.setDrawColor(GOLD); doc.setLineWidth(0.3); doc.roundedRect(sx + 1, y, sw - 2, 18, 2, 2)
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(MUTED)
    doc.text(label.toUpperCase(), sx + sw / 2, y + 6, { align: 'center', charSpace: 0.3 })
    doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(INK)
    doc.text(value, sx + sw / 2, y + 13.5, { align: 'center' })
  })
  y += 25

  const heading = (t: string) => {
    doc.setFont('times', 'bolditalic'); doc.setFontSize(14); doc.setTextColor(GREEN)
    doc.text(t, M, y)
    doc.setDrawColor(GOLD); doc.setLineWidth(0.3); doc.line(M, y + 2, W - M, y + 2)
    y += 8
  }

  // Choices
  heading('What you chose')
  const picks: [string, string][] = [
    ['Industry', ind.label],
    ['What needs fixing', uc.label],
    ['Engineers working on automation', String(input.engineers)],
    [ind.lineNoun, String(input.lines)],
    [ind.siteNoun, String(input.sites)],
    ['Cost of one hour of unplanned stop', fmtMoney(input.costPerHour)],
  ]
  // Two columns of label + value. A value too long to sit beside its label (a long
  // solution name, say) drops to its own line under the label, and that row grows.
  doc.setFontSize(10)
  const colW = (W - 2 * M) / 2 - 6
  const fitsBeside = (k: string, v: string) => {
    doc.setFont('helvetica', 'normal'); const kw = doc.getTextWidth(clean(k))
    doc.setFont('helvetica', 'bold'); const vw = doc.getTextWidth(clean(v))
    return kw + vw + 4 <= colW
  }
  for (let r = 0; r < picks.length; r += 2) {
    let rowH = 6.5
    picks.slice(r, r + 2).forEach(([k, v], col) => {
      const px = M + col * ((W - 2 * M) / 2)
      doc.setFont('helvetica', 'normal'); doc.setTextColor(MUTED); doc.text(clean(k), px, y)
      doc.setFont('helvetica', 'bold'); doc.setTextColor(INK)
      if (fitsBeside(k, v)) {
        doc.text(clean(v), px + colW, y, { align: 'right' })
      } else {
        doc.text(clean(v), px, y + 5, { maxWidth: colW })
        rowH = 11.5
      }
    })
    y += rowH
  }
  y += 5

  // Breakdown
  heading('Where the value comes from')
  const max = Math.max(1, ...result.lines.map(l => l.value))
  const barX = M + 70, barW = W - M - barX - 28
  result.lines.forEach((l) => {
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(INK); doc.text(l.label, M, y)
    doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(MUTED)
    const sub = doc.splitTextToSize(clean(l.sub), 64).slice(0, 2)
    doc.text(sub, M, y + 4)
    doc.setFillColor('#EFE6D4'); doc.roundedRect(barX, y - 3.5, barW, 4.5, 1.5, 1.5, 'F')
    doc.setFillColor(l.key === 'downtime' ? RED : l.key === 'engineering' ? GREEN : GOLD)
    doc.roundedRect(barX, y - 3.5, Math.max(1.5, (l.value / max) * barW), 4.5, 1.5, 1.5, 'F')
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(INK)
    doc.text(fmtMoney(l.value), W - M, y, { align: 'right' })
    y += 7.5 + sub.length * 3
  })
  y += 1

  // What's in the box
  heading('What\'s in the box')
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(INK)
  uc.inside.forEach((item) => {
    doc.setFillColor(RED); doc.circle(M + 1.5, y - 1.2, 1, 'F')
    doc.text(clean(item), M + 5, y)
    y += 5.5
  })
  y += 3

  // Footer: the booking ask
  const fy = H - 42
  if (y - 5.5 - 3 > fy - 4) console.warn('gift-pdf: page 1 content runs into the footer', y)
  doc.setFillColor(INDIGO); doc.roundedRect(M, fy, W - 2 * M, 24, 3, 3, 'F')
  doc.setFont('times', 'bolditalic'); doc.setFontSize(15); doc.setTextColor('#FFFFFF')
  doc.text('Talk to us.', M + 8, fy + 9)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor('#E0E7FF')
  doc.text('Book 30 minutes and we will build this model against your own lines and sites.', M + 8, fy + 15)
  doc.setTextColor('#FDE68A'); doc.setFont('helvetica', 'bold')
  doc.textWithLink('flowfuse.com/book-demo', M + 8, fy + 20.5, { url: 'https://flowfuse.com/book-demo/' })
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(MUTED)
  doc.textWithLink('Open your present again', M, H - 13, { url: shareUrl })
  doc.text('flowfuse.com', W - M, H - 13, { align: 'right' })

  // Page 2: how the estimate was worked out
  doc.addPage()
  frame()
  holly(W - 26, 26, -1)
  y = 48
  heading('How we worked it out')
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); doc.setTextColor(MUTED)
  const notes = [
    `${ind.label}: each of your ${ind.lineNoun.toLowerCase()} loses ${ind.stopHoursPerLine} hours a year to unplanned stops before the fix, and the fix removes ${Math.round(uc.downtimeCut * 100)}% of them. ${ind.costNote}`,
    `${uc.label}: hands back ${Math.round(uc.engRecovery * 100)}% of the time engineers spend hunting for information, reuses ${uc.appsPerSite} applications at every extra site and replaces ${Math.round(uc.visitCut * 100)}% of ${uc.visitsPerSite} site visits per site a year with a remote deploy.`,
    ...ASSUMPTIONS,
    'This is a directional estimate for planning, not a quote or a guarantee.',
  ]
  notes.forEach((n) => {
    const lines = doc.splitTextToSize(clean(n), W - 2 * M - 4)
    doc.text(lines, M + 2, y)
    y += lines.length * 4.4 + 2.5
  })


  const slug = (input.company || ind.label).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  doc.save(`flowfuse-gift-of-the-fix-${slug || 'present'}.pdf`)
}
