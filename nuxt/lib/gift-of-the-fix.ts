// The Gift of the Fix: options, value model and copy for /gift-of-the-fix/.
//
// The model deliberately reuses the constants of components/RoiCalculator.vue
// (McKinsey search share, $150k loaded engineer cost, 45% reuse cut, the same
// representative package price with the same volume taper), so the two tools
// never disagree about the same team. What this one adds is the industry and
// use-case layer: downtime cost, unplanned stop hours and how much of each lever
// a given use case actually moves.
//
// Every number here is a conservative starting point a visitor can see in the
// fine print. None of them is a FlowFuse customer outcome.

export type IndustryKey = 'automotive' | 'aviation-aerospace' | 'building-materials' | 'energy-utilities' | 'industrial-machinery'
export type UseCaseKey = 'production-line-monitoring' | 'shop-floor-communication' | 'remote-device-management' | 'scada' | 'mes' | 'uns' | 'it-ot-middleware' | 'data-integration'

export type WrapPattern = 'candy' | 'stars' | 'plaid' | 'snowflakes' | 'holly'

export interface Industry {
  key: IndustryKey
  label: string
  icon: string
  // Wrapping paper: base colour, pattern colour and a CSS background pattern name.
  wrap: { base: string, ink: string, accent: string, pattern: WrapPattern, name: string }
  lineNoun: string     // what a "line" is called in this industry
  siteNoun: string     // what a "factory" is called
  costPerHour: number  // default cost of one hour of unplanned stop, USD
  costNote: string
  stopHoursPerLine: number // unplanned stop hours per line per year before the fix
  href: string
}

export interface UseCase {
  key: UseCaseKey
  label: string
  icon: string
  ribbon: string       // satin ribbon colour (all light or metallic, so they read on every paper)
  ribbonName: string
  fix: string          // one-line description of what's being fixed
  inside: string[]     // what's in the box (what gets built)
  downtimeCut: number  // share of unplanned stop hours this removes
  engRecovery: number  // share of information-search time handed back to engineers
  appsPerSite: number  // applications per site that can be built once and reused elsewhere
  visitsPerSite: number // site visits per site per year for changes and fixes
  visitCut: number     // share of those visits remote deployment removes
  href: string
}

export const INDUSTRIES: Industry[] = [
  {
    key: 'automotive',
    label: 'Automotive',
    icon: 'i-lucide-car',
    wrap: { base: '#A3121F', ink: '#F7EFE2', accent: '#E8C46A', pattern: 'candy', name: 'Candy-cane red' },
    lineNoun: 'Production lines',
    siteNoun: 'Plants',
    costPerHour: 200000,
    costNote: 'Siemens (2024) puts an hour of stopped automotive production at about $2.3M; this starts at under a tenth of that.',
    stopHoursPerLine: 30,
    href: '/industries/automotive/',
  },
  {
    key: 'aviation-aerospace',
    label: 'Aviation & Aerospace',
    icon: 'i-lucide-plane',
    wrap: { base: '#16204A', ink: '#E8C46A', accent: '#F7EFE2', pattern: 'stars', name: 'Midnight with gold stars' },
    lineNoun: 'Production cells',
    siteNoun: 'Facilities',
    costPerHour: 40000,
    costNote: 'A conservative starting point. Replace it with your own cost of a stopped cell.',
    stopHoursPerLine: 25,
    href: '/industries/aviation-aerospace/',
  },
  {
    key: 'building-materials',
    label: 'Building Materials',
    icon: 'i-lucide-brick-wall',
    wrap: { base: '#1F4D33', ink: '#A3121F', accent: '#E8C46A', pattern: 'plaid', name: 'Evergreen tartan' },
    lineNoun: 'Production lines',
    siteNoun: 'Plants',
    costPerHour: 15000,
    costNote: 'A conservative starting point. Replace it with your own cost of a stopped line.',
    stopHoursPerLine: 40,
    href: '/industries/building-materials/',
  },
  {
    key: 'energy-utilities',
    label: 'Energy & Utilities',
    icon: 'i-lucide-zap',
    wrap: { base: '#173E5C', ink: '#F7EFE2', accent: '#9FC9E0', pattern: 'snowflakes', name: 'Winter-blue snowflakes' },
    lineNoun: 'Stations or assets',
    siteNoun: 'Sites',
    costPerHour: 30000,
    costNote: 'A conservative starting point. Replace it with your own cost of an asset outage.',
    stopHoursPerLine: 20,
    href: '/industries/energy-utilities/',
  },
  {
    key: 'industrial-machinery',
    label: 'Industrial Machinery',
    icon: 'i-lucide-cog',
    wrap: { base: '#6E1423', ink: '#2F7D4A', accent: '#D7263D', pattern: 'holly', name: 'Holly on burgundy' },
    lineNoun: 'Lines or machine cells',
    siteNoun: 'Plants',
    costPerHour: 25000,
    costNote: 'The same conservative default as our ROI calculator; ABB (2023) puts the industry average at $125k an hour.',
    stopHoursPerLine: 35,
    href: '/industries/industrial-machinery/',
  },
]

export const USE_CASES: UseCase[] = [
  {
    key: 'production-line-monitoring',
    label: 'Production line monitoring',
    icon: 'i-lucide-activity',
    ribbon: '#E3B54F', ribbonName: 'Gold satin',
    fix: 'Lines that tell you why they stopped, while there is still time to act.',
    inside: ['Live OEE and stop reasons for every line', 'Alerts routed to the person who can fix it', 'The same dashboard rolled out to every plant'],
    downtimeCut: 0.12, engRecovery: 0.25, appsPerSite: 3, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/production-line-monitoring/',
  },
  {
    key: 'shop-floor-communication',
    label: 'Shop floor communication',
    icon: 'i-lucide-megaphone',
    ribbon: '#F4EBDC', ribbonName: 'Ivory satin',
    fix: 'The person who can fix a stop hears about it the moment it happens.',
    inside: ['Stop alerts sent to the right team, with machine context', 'Acknowledge and escalate from any screen', 'A record of every response time'],
    downtimeCut: 0.10, engRecovery: 0.20, appsPerSite: 2, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/shop-floor-communication/',
  },
  {
    key: 'remote-device-management',
    label: 'Remote device management',
    icon: 'i-lucide-satellite-dish',
    ribbon: '#D3D9E2', ribbonName: 'Silver satin',
    fix: 'Update, fix and roll back every edge device without driving to site.',
    inside: ['Remote edit and deploy for every device', 'Snapshots and one-click rollback', 'Staged rollouts across the whole fleet'],
    downtimeCut: 0.05, engRecovery: 0.20, appsPerSite: 2, visitsPerSite: 12, visitCut: 0.6,
    href: '/use-cases/remote-device-management/',
  },
  {
    key: 'scada',
    label: 'Extend your SCADA',
    icon: 'i-lucide-monitor-cog',
    ribbon: '#C9783F', ribbonName: 'Copper satin',
    fix: 'Reach the devices your SCADA can’t, and take reporting off it.',
    inside: ['Connections to devices SCADA can’t reach', 'Automated reports and alert escalation', 'SCADA data shared with MES, ERP and the cloud'],
    downtimeCut: 0.06, engRecovery: 0.25, appsPerSite: 3, visitsPerSite: 6, visitCut: 0.5,
    href: '/use-cases/scada/',
  },
  {
    key: 'mes',
    label: 'Composable MES',
    icon: 'i-lucide-blocks',
    ribbon: '#E9D3A0', ribbonName: 'Champagne satin',
    fix: 'Build the operator apps and workflows around your MES one at a time.',
    inside: ['Operator apps for each line', 'Integrations between MES and the machines', 'Workflows reused from plant to plant'],
    downtimeCut: 0.06, engRecovery: 0.30, appsPerSite: 4, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/mes/',
  },
  {
    key: 'uns',
    label: 'Unified Namespace',
    icon: 'i-lucide-network',
    ribbon: '#D99A8B', ribbonName: 'Rose-gold satin',
    fix: 'Every machine’s data in one place, named the same way at every plant.',
    inside: ['Every machine connected and contextualized', 'A built-in MQTT broker', 'One namespace managed across every plant'],
    downtimeCut: 0.05, engRecovery: 0.35, appsPerSite: 3, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/uns/',
  },
  {
    key: 'it-ot-middleware',
    label: 'IT/OT integration',
    icon: 'i-lucide-arrow-left-right',
    ribbon: '#BFA25A', ribbonName: 'Antique gold',
    fix: 'Plants connected to ERP, MES and the cloud in both directions.',
    inside: ['Two-way links between the plant and ERP', 'One platform IT governs and OT runs', 'Every plant integrated the same way'],
    downtimeCut: 0.04, engRecovery: 0.30, appsPerSite: 3, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/it-ot-middleware/',
  },
  {
    key: 'data-integration',
    label: 'Data integration',
    icon: 'i-lucide-database',
    ribbon: '#EFE3C2', ribbonName: 'Cream velvet',
    fix: 'Data from any industrial source to any destination, without custom code.',
    inside: ['Connectors for PLCs, databases and APIs', 'Transformations built visually', 'Pipelines reused at every site'],
    downtimeCut: 0.04, engRecovery: 0.30, appsPerSite: 3, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/data-integration/',
  },
]

// ── Shared constants (kept equal to components/RoiCalculator.vue) ──
export const SEARCH_SHARE = 0.20          // McKinsey (2012): ~20% of the work-week lost finding information
export const ENGINEER_COST = 150000       // fully-loaded $/engineer/yr
export const WORK_HOURS = 2080
export const HOURLY = ENGINEER_COST / WORK_HOURS
export const HOURS_PER_APP = 120          // engineer-hours to build one application from scratch
export const REUSE_CUT = 0.45             // bottom of Lim (IEEE Software, 1994) 40–57% range, as in the ROI calculator
export const COST_PER_VISIT = 1200        // travel + on-site time for one site visit
export const PACKAGE_BASE = 249 * 100

export function volumeFactor (n: number): number {
  if (n >= 10) return 0.80
  if (n >= 5) return 0.85
  if (n >= 2) return 0.90
  return 1
}

export interface GiftInput {
  industry: IndustryKey
  useCase: UseCaseKey
  engineers: number
  lines: number
  sites: number
  costPerHour: number
  name?: string
  company?: string
}

export interface GiftLine { key: string, label: string, sub: string, value: number }

export interface GiftResult {
  lines: GiftLine[]
  total: number
  hoursBack: number
  investment: number
  multiple: number
  payback: string
}

export const industryOf = (k: string) => INDUSTRIES.find(i => i.key === k)
export const useCaseOf = (k: string) => USE_CASES.find(u => u.key === k)

export function computeGift (input: GiftInput): GiftResult {
  const ind = industryOf(input.industry) ?? INDUSTRIES[0]!
  const uc = useCaseOf(input.useCase) ?? USE_CASES[0]!
  const engineers = Math.max(0, input.engineers)
  const lines = Math.max(0, input.lines)
  const sites = Math.max(1, input.sites)

  const downtime = lines * ind.stopHoursPerLine * input.costPerHour * uc.downtimeCut
  const engHours = engineers * WORK_HOURS * SEARCH_SHARE * uc.engRecovery
  const engineering = engHours * HOURLY
  const rolloutHours = (sites - 1) * uc.appsPerSite * HOURS_PER_APP * REUSE_CUT
  const rollout = rolloutHours * HOURLY
  const visits = sites * uc.visitsPerSite * uc.visitCut * COST_PER_VISIT

  const result: GiftLine[] = [
    { key: 'downtime', label: 'Downtime you get back', sub: `${Math.round(uc.downtimeCut * 100)}% fewer unplanned stop hours across ${lines} ${ind.lineNoun.toLowerCase()}`, value: downtime },
    { key: 'engineering', label: 'Engineering hours handed back', sub: `${Math.round(engHours).toLocaleString('en-US')} hours a year your team stops spending hunting for information`, value: engineering },
    { key: 'rollout', label: 'Build once, deploy everywhere', sub: sites > 1 ? `${uc.appsPerSite} applications reused across ${sites - 1} more ${ind.siteNoun.toLowerCase()}` : 'Grows with every site you add', value: rollout },
    { key: 'visits', label: 'Site visits you skip', sub: `${Math.round(sites * uc.visitsPerSite * uc.visitCut)} trips a year replaced by a remote deploy`, value: visits },
  ]
  const total = result.reduce((s, l) => s + l.value, 0)
  const investment = Math.round(sites * PACKAGE_BASE * volumeFactor(sites))
  const multiple = investment > 0 ? Math.round(total / investment * 10) / 10 : 0

  return {
    lines: result,
    total,
    hoursBack: Math.round(engHours + rolloutHours),
    investment,
    multiple,
    payback: paybackBand(investment, total),
  }
}

export function paybackBand (investment: number, annual: number): string {
  const m = annual > 0 ? investment / (annual / 12) : Infinity
  if (!isFinite(m)) return 'more than a year'
  if (m < 1) return 'under a month'
  if (m < 3) return '1 to 3 months'
  if (m < 6) return '3 to 6 months'
  if (m < 12) return '6 to 12 months'
  return 'about a year or more'
}

// Very large multiples read as a typo to a finance team, so cap what the page shows.
export const multipleLabel = (m: number) => m > 20 ? 'over 20×' : `${m}×`

export const fmtMoney = (n: number) => '$' + Math.round(n).toLocaleString('en-US')
export function fmtShort (n: number): string {
  if (n >= 1_000_000) return '$' + (n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1) + 'M'
  if (n >= 1000) return '$' + Math.round(n / 1000) + 'k'
  return '$' + Math.round(n)
}

// ── Shareable URL state: a rep can send a pre-wrapped present ──
export function toQuery (g: GiftInput, open = false): Record<string, string> {
  const q: Record<string, string> = {
    i: g.industry, u: g.useCase,
    e: String(g.engineers), l: String(g.lines), s: String(g.sites), c: String(g.costPerHour),
  }
  if (g.company) q.co = g.company
  if (g.name) q.n = g.name
  if (open) q.open = '1'
  return q
}

export function fromQuery (q: Record<string, unknown>): Partial<GiftInput> & { open?: boolean } {
  const str = (v: unknown) => (Array.isArray(v) ? v[0] : v) as string | undefined
  const num = (v: unknown, min: number, max: number) => {
    const n = Number(str(v))
    return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : undefined
  }
  const out: Partial<GiftInput> & { open?: boolean } = {}
  const i = str(q.i); if (i && industryOf(i)) out.industry = i as IndustryKey
  const u = str(q.u); if (u && useCaseOf(u)) out.useCase = u as UseCaseKey
  const e = num(q.e, 1, 500); if (e !== undefined) out.engineers = e
  const l = num(q.l, 1, 500); if (l !== undefined) out.lines = l
  const s = num(q.s, 1, 200); if (s !== undefined) out.sites = s
  const c = num(q.c, 1000, 5_000_000); if (c !== undefined) out.costPerHour = c
  const co = str(q.co); if (co) out.company = co.slice(0, 60)
  const n = str(q.n); if (n) out.name = n.slice(0, 60)
  if (str(q.open) === '1') out.open = true
  return out
}

export const ASSUMPTIONS = [
  'Engineers lose about 20% of the work-week finding information (McKinsey, 2012). Each use case hands back a share of that time.',
  'A fully loaded engineer costs $150,000 a year over 2,080 working hours.',
  'An application takes 120 engineer-hours to build from scratch, and reuse cuts that by 45%, the bottom of the 40–57% range Lim published in IEEE Software (1994).',
  'A site visit for a change or fix costs $1,200 in travel and on-site time.',
  'The investment is a representative blended package price per site with a volume discount, not a quote.',
]

// ── Lead capture for the PDF gate ──
// The HubSpot form the gate submits to through the Forms API. Null keeps the gate working
// (email asked, PDF delivered) without sending anything, until the form exists. It uses the
// same three contact properties as the calculator reports, so one setup serves both:
// calculator_report, calculator_report_url and calculator_report_summary, plus the standard
// email, firstname and company.
export const GIFT_FORM_ID: string | null = null
export const HUBSPOT_PORTAL_ID = '26586079'

export const TIMELINES = [
  { value: 'this-quarter', label: 'This quarter' },
  { value: 'this-year', label: 'In the next year' },
  { value: 'exploring', label: 'Just exploring' },
] as const
export type Timeline = typeof TIMELINES[number]['value']

// One line for whoever follows up on the lead.
export function giftSummary (g: GiftInput, r: GiftResult, timeline?: Timeline): string {
  const ind = industryOf(g.industry)!
  const uc = useCaseOf(g.useCase)!
  const when = TIMELINES.find(t => t.value === timeline)?.label
  return `${ind.label} / ${uc.label}: ${fmtMoney(r.total)}/yr, ${multipleLabel(r.multiple)} ROI, payback ${r.payback}. `
    + `${g.engineers} engineers, ${g.lines} ${ind.lineNoun.toLowerCase()}, ${g.sites} ${ind.siteNoun.toLowerCase()}, ${fmtMoney(g.costPerHour)}/h downtime.`
    + (when ? ` Timeline: ${when}.` : '')
}
