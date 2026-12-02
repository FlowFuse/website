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
export type UseCaseKey = 'cnc-machining' | 'packaging' | 'visual-inspection' | 'vibration-monitoring' | 'well-production' | 'remote-energy'

export type WrapPattern = 'christmas-cars' | 'rocket-reindeer' | 'gingerbread' | 'pylon-lights' | 'robot-elves'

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
    wrap: { base: '#A3121F', ink: '#F7EFE2', accent: '#E8C46A', pattern: 'christmas-cars', name: 'Bringing the tree home' },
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
    wrap: { base: '#16204A', ink: '#E8C46A', accent: '#F7EFE2', pattern: 'rocket-reindeer', name: 'Rocket-powered reindeer' },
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
    wrap: { base: '#1F4D33', ink: '#A3121F', accent: '#E8C46A', pattern: 'gingerbread', name: 'Gingerbread brickworks' },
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
    wrap: { base: '#173E5C', ink: '#F7EFE2', accent: '#9FC9E0', pattern: 'pylon-lights', name: 'Pylons in fairy lights' },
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
    wrap: { base: '#6E1423', ink: '#2F7D4A', accent: '#D7263D', pattern: 'robot-elves', name: 'Robot elves' },
    lineNoun: 'Lines or machine cells',
    siteNoun: 'Plants',
    costPerHour: 25000,
    costNote: 'The same conservative default as our ROI calculator; ABB (2023) puts the industry average at $125k an hour.',
    stopHoursPerLine: 35,
    href: '/industries/industrial-machinery/',
  },
]

// The six FlowFuse solutions (the solution examples sheet). Only Production Line
// Monitoring has its own page so far, so CNC and packaging link there and the rest link
// to /product/, which lists all six.
export const USE_CASES: UseCase[] = [
  {
    key: 'cnc-machining',
    label: 'CNC and Machining Performance',
    icon: 'i-lucide-drill',
    ribbon: '#E3B54F', ribbonName: 'Gold satin',
    fix: 'See why every machine isn’t cutting, and fix the biggest loss first.',
    inside: ['Spindle utilization and stop reasons for every machine', 'Alerts to the person who can clear the stop', 'The same monitoring rolled out to every plant'],
    downtimeCut: 0.12, engRecovery: 0.25, appsPerSite: 3, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/production-line-monitoring/',
  },
  {
    key: 'packaging',
    label: 'Packaging Production Performance',
    icon: 'i-lucide-package',
    ribbon: '#F4EBDC', ribbonName: 'Ivory satin',
    fix: 'Find the micro-stops and changeovers that keep packaging lines short of target.',
    inside: ['Live OEE, micro-stops and changeover time for every line', 'Stop reasons captured at the machine, not on paper', 'One line’s fix copied to every line'],
    downtimeCut: 0.12, engRecovery: 0.25, appsPerSite: 3, visitsPerSite: 4, visitCut: 0.5,
    href: '/use-cases/production-line-monitoring/',
  },
  {
    key: 'visual-inspection',
    label: 'Visual Quality Inspection and Response',
    icon: 'i-lucide-scan-eye',
    ribbon: '#D3D9E2', ribbonName: 'Silver satin',
    fix: 'Catch defects on camera and respond at the line, with a person approving the response.',
    inside: ['Camera inspection results tied to the machine and batch', 'Line responses that a person approves before they run', 'Every defect recorded for traceability'],
    downtimeCut: 0.06, engRecovery: 0.25, appsPerSite: 2, visitsPerSite: 4, visitCut: 0.5,
    href: '/product/',
  },
  {
    key: 'vibration-monitoring',
    label: 'Vibration-Based Condition Monitoring',
    icon: 'i-lucide-activity',
    ribbon: '#C9783F', ribbonName: 'Copper satin',
    fix: 'Spot bearing and motor wear in vibration trends before it stops production.',
    inside: ['Vibration trends for critical motors, pumps and fans', 'Alerts when an asset drifts outside its normal range', 'Maintenance work raised with the readings attached'],
    downtimeCut: 0.15, engRecovery: 0.20, appsPerSite: 2, visitsPerSite: 6, visitCut: 0.5,
    href: '/product/',
  },
  {
    key: 'well-production',
    label: 'Well Production Optimization',
    icon: 'i-lucide-droplets',
    ribbon: '#E9D3A0', ribbonName: 'Champagne satin',
    fix: 'Keep every well producing, with setpoint changes a person approves.',
    inside: ['Live production and cycle data for every well', 'Setpoint changes proposed, approved and logged', 'Fewer trips to check wells that are running fine'],
    downtimeCut: 0.08, engRecovery: 0.20, appsPerSite: 2, visitsPerSite: 12, visitCut: 0.6,
    href: '/product/',
  },
  {
    key: 'remote-energy',
    label: 'Remote Energy System Service',
    icon: 'i-lucide-radio-tower',
    ribbon: '#D99A8B', ribbonName: 'Rose-gold satin',
    fix: 'Diagnose and fix remote energy sites without a wasted visit.',
    inside: ['Live status for every remote site and asset', 'Fixes and updates deployed remotely, with rollback', 'Site visits only when someone has to be there'],
    downtimeCut: 0.05, engRecovery: 0.20, appsPerSite: 2, visitsPerSite: 12, visitCut: 0.7,
    href: '/product/',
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
    { key: 'rollout', label: 'Reuse at every site', sub: sites > 1 ? `${uc.appsPerSite} applications reused across ${sites - 1} more ${ind.siteNoun.toLowerCase()}` : 'Grows with every site you add', value: rollout },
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
