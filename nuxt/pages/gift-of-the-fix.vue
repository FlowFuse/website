<script setup lang="ts">
// The Gift of the Fix: a Christmas sales tool. The visitor opens a card, wraps a
// present around their industry, use case and size, then unwraps an estimate of
// what the fix is worth a year. It ends on a booking embed and a PDF to take away.
//
// The model and copy live in lib/gift-of-the-fix.ts, the present in
// components/gift/Present.vue and the PDF in lib/gift-pdf.ts. The choices sync to
// the URL, so a rep can send a prospect a present that is already wrapped.
//
// pages/gift/[industry]/[useCase].vue renders this same page for links shared on
// social media; there the industry and use case come from the path.
import {
  INDUSTRIES, USE_CASES, ASSUMPTIONS, computeGift, fmtMoney, fmtShort, fromQuery, toQuery, multipleLabel,
  industryOf, useCaseOf, type GiftInput, type IndustryKey, type UseCaseKey,
} from '../lib/gift-of-the-fix'
import { wrapTile, hollySprigSvg } from '../lib/gift-wrap-patterns'
import { shareIntent, downloadShareImage, type Network } from '../lib/gift-share'
import LinkedinIcon from '../components/icons/LinkedinIcon.vue'
import FacebookIcon from '../components/icons/FacebookIcon.vue'
import TwitterIcon from '../components/icons/TwitterIcon.vue'

// window.capture is injected by the site's analytics script; absent outside production.
function capture (eventName: string, payload?: Record<string, unknown>) {
  if (typeof (window as any).capture === 'function') (window as any).capture(eventName, payload)
}

const route = useRoute()
const router = useRouter()

// ── State ──
const industry = ref<IndustryKey | null>(null)
const useCase = ref<UseCaseKey | null>(null)
const engineers = ref(15)
const lines = ref(6)
const sites = ref(3)
const costPerHour = ref(25000)
const costTouched = ref(false)
const name = ref('')
const company = ref('')

const cardOpen = ref(false)
// On desktop the cover swings over and comes to rest flat as the left page. Once it has
// landed, the left page with the steps takes its place (they look identical).
const cardLanded = ref(false)
watch(cardOpen, (o) => {
  if (!o) { cardLanded.value = false; return }
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  setTimeout(() => { cardLanded.value = true }, reduced ? 0 : 1350)
})
const step = ref(1)
const pulse = ref(0)
const opening = ref(false)
const opened = ref(false)

const ind = computed(() => industry.value ? industryOf(industry.value)! : null)
const uc = computed(() => useCase.value ? useCaseOf(useCase.value)! : null)

// Each industry brings its own default downtime cost until the visitor edits it.
watch(industry, (k) => {
  if (k && !costTouched.value) costPerHour.value = industryOf(k)!.costPerHour
})

const input = computed<GiftInput>(() => ({
  industry: industry.value ?? 'industrial-machinery',
  useCase: useCase.value ?? 'packaging',
  engineers: engineers.value,
  lines: lines.value,
  sites: sites.value,
  costPerHour: costPerHour.value,
  name: name.value.trim() || undefined,
  company: company.value.trim() || undefined,
}))
const result = computed(() => computeGift(input.value))
const maxLine = computed(() => Math.max(1, ...result.value.lines.map(l => l.value)))

// The present grows with the operation.
const presentScale = computed(() => 0.82 + Math.min(0.4, Math.log10(1 + lines.value + sites.value * 2) * 0.24))
const tagText = computed(() => company.value.trim() || name.value.trim() || null)

// ── Steps ──
const STEPS = [
  { n: 1, title: 'Choose your wrapping paper', hint: 'Pick your industry.' },
  { n: 2, title: 'Choose what goes inside', hint: 'Pick a solution.' },
  { n: 3, title: 'Size up the present', hint: 'Tell us how big your operation is.' },
  { n: 4, title: 'Write the gift tag', hint: 'Optional, and it stays in your browser and your PDF.' },
]
const canNext = computed(() => (step.value === 1 && !!industry.value) || (step.value === 2 && !!useCase.value) || step.value >= 3)

function go (n: number) {
  step.value = Math.min(4, Math.max(1, n))
  capture('gift-step', { step: step.value })
}
function pickIndustry (k: IndustryKey) {
  industry.value = k
  pulse.value++
  capture('gift-industry', { industry: k })
  setTimeout(() => { if (step.value === 1) go(2) }, 450)
}
function pickUseCase (k: UseCaseKey) {
  useCase.value = k
  pulse.value++
  capture('gift-use-case', { useCase: k })
  setTimeout(() => { if (step.value === 2) go(3) }, 450)
}

// Bump the present when the size settles, not on every slider tick.
let sizeTimer: ReturnType<typeof setTimeout> | undefined
watch([engineers, lines, sites], () => {
  clearTimeout(sizeTimer)
  sizeTimer = setTimeout(() => pulse.value++, 350)
})

function openCard () {
  cardOpen.value = true
  capture('gift-card-open')
}

// ── Unwrap ──
const snow = ref<{ burst: (x: number, y: number) => void }>()
const stageEl = ref<HTMLElement>()
const sceneEl = ref<HTMLElement>()
const resultEl = ref<HTMLElement>()

function unwrap () {
  if (!industry.value || !useCase.value) return
  opening.value = true
  capture('gift-unwrap', { ...input.value, name: undefined, company: undefined, total: Math.round(result.value.total) })
}

function onOpened () {
  opened.value = true
  const s = stageEl.value?.getBoundingClientRect()
  const c = sceneEl.value?.getBoundingClientRect()
  if (s && c) snow.value?.burst(s.left - c.left + s.width / 2, s.top - c.top + s.height * 0.45)
  countUp()
  setTimeout(() => resultEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 1400)
}

function rewrap () {
  opening.value = false
  opened.value = false
  shown.value = 0
  step.value = 1
  sceneEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  capture('gift-rewrap')
}

// Count the headline number up when it's revealed.
const shown = ref(0)
function countUp () {
  const target = result.value.total
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { shown.value = target; return }
  const start = performance.now()
  const dur = 1800
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur)
    shown.value = target * (1 - Math.pow(1 - p, 3))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
watch(() => result.value.total, (t) => { if (opened.value) shown.value = t })

// ── URL sync and share ──
// Query keys the page owns. Anything else on the URL (utm_* tags, a rep= tag, ad click
// ids) belongs to whoever sent the visitor, so it is kept through every URL rewrite and
// carried into the share link.
const OWN_KEYS = new Set(['i', 'u', 'e', 'l', 's', 'c', 'co', 'n', 'open'])
function outsideQuery (): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(route.query)) {
    const val = Array.isArray(v) ? v[0] : v
    if (!OWN_KEYS.has(k) && typeof val === 'string') out[k] = val
  }
  return out
}

function shareUrl () {
  const q = new URLSearchParams({ ...outsideQuery(), ...toQuery(input.value, true) }).toString()
  return `${window.location.origin}/gift-of-the-fix/?${q}`
}
let urlTimer: ReturnType<typeof setTimeout> | undefined
watch(input, () => {
  if (!industry.value || !useCase.value) return
  clearTimeout(urlTimer)
  // Name and company stay out of the live URL (analytics records page URLs); only
  // the share link the visitor copies themselves carries them.
  urlTimer = setTimeout(() => router.replace({ query: { ...outsideQuery(), ...toQuery({ ...input.value, name: undefined, company: undefined }, opened.value) } }), 400)
}, { deep: true })

const copied = ref(false)
async function copyLink () {
  try {
    await navigator.clipboard.writeText(shareUrl())
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch { window.prompt('Copy this link', shareUrl()) }
  capture('gift-share')
}

// The PDF sits behind an email gate (components/gift/PdfGate.vue). Once a visitor has
// given an email on this visit, later downloads skip the gate. Nothing about it is stored.
const gate = ref<{ open: () => void }>()
const unlocked = ref(false)
const pdfSent = ref(false)
function requestPdf () {
  if (unlocked.value) downloadPdf()
  else gate.value?.open()
}
function onUnlocked (d: { name: string, company: string }) {
  unlocked.value = true
  if (d.name) name.value = d.name
  if (d.company) company.value = d.company
  downloadPdf()
}

const pdfBusy = ref(false)
async function downloadPdf () {
  pdfBusy.value = true
  try {
    const { downloadGiftPdf } = await import('../lib/gift-pdf')
    await downloadGiftPdf(input.value, result.value, shareUrl())
    capture('gift-pdf', { industry: industry.value, useCase: useCase.value })
    pdfSent.value = true
  } finally { pdfBusy.value = false }
}

// On desktop the card fills the window below the site header. The header's height
// varies (utility bar, banners), so measure where this section starts instead of
// hardcoding it. 110px is the utility bar plus the header, used until measured.
const giftTop = ref('110px')
function measureTop () {
  const el = sceneEl.value
  if (el) giftTop.value = `${Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY))}px`
}
onMounted(() => {
  measureTop()
  window.addEventListener('resize', measureTop)
})
onBeforeUnmount(() => window.removeEventListener('resize', measureTop))

onMounted(async () => {
  await router.isReady()
  // On a social share page the industry and use case are in the path; the query wins
  // if the visitor has since changed them.
  const q = fromQuery({ i: route.params.industry, u: route.params.useCase, ...route.query })
  if (q.industry) industry.value = q.industry
  if (q.costPerHour) { costPerHour.value = q.costPerHour; costTouched.value = true }
  if (q.useCase) useCase.value = q.useCase
  if (q.engineers) engineers.value = q.engineers
  if (q.lines) lines.value = q.lines
  if (q.sites) sites.value = q.sites
  if (q.name) name.value = q.name
  if (q.company) company.value = q.company
  // A pre-wrapped link skips the card cover and goes straight to the unwrap.
  if (q.industry && q.useCase) {
    cardOpen.value = true
    step.value = 4
    // Wait for the cover to land before the present unwraps.
    if (q.open) setTimeout(unwrap, 1700)
  }
})

// ── Presentation helpers ──
const swatch = (k: IndustryKey) => {
  const w = industryOf(k)!.wrap
  const t = wrapTile(w.pattern, w.base, w.ink, w.accent)
  return { backgroundImage: t.image, backgroundSize: t.size }
}
const holly = `data:image/svg+xml,${encodeURIComponent(hollySprigSvg(90))}`
const BAR_COLORS: Record<string, string> = { downtime: '#A3121F', engineering: '#1F4D33', rollout: '#C9A13B', visits: '#173E5C' }

const fields = computed(() => [
  { key: 'engineers', label: 'Engineers working on automation', model: engineers, min: 1, max: 200 },
  { key: 'lines', label: ind.value?.lineNoun ?? 'Production lines', model: lines, min: 1, max: 100 },
  { key: 'sites', label: ind.value?.siteNoun ?? 'Plants or sites', model: sites, min: 1, max: 50 },
])

// ── Share on social media ──
const NETWORKS: { key: Network, label: string, icon: any }[] = [
  { key: 'linkedin', label: 'LinkedIn', icon: LinkedinIcon },
  { key: 'facebook', label: 'Facebook', icon: FacebookIcon },
  { key: 'x', label: 'X', icon: TwitterIcon },
]
function shareOn (n: Network) {
  window.open(shareIntent(n, input.value, result.value), '_blank', 'noopener,noreferrer,width=640,height=640')
  capture('gift-social-share', { network: n, industry: industry.value, useCase: useCase.value })
}
const imageBusy = ref(false)
async function saveImage () {
  imageBusy.value = true
  try {
    await downloadShareImage(input.value, result.value)
    capture('gift-share-image', { industry: industry.value, useCase: useCase.value })
  } finally { imageBusy.value = false }
}

// A social share page sets its own title and preview card for its present.
if (!route.params.industry) {
  useSeoMeta({
    title: 'The Gift of the Fix',
    description: 'Pick your industry, the fix you need and the size of your operation, then unwrap what the fix is worth to you each year.',
    ogUrl: 'https://flowfuse.com/gift-of-the-fix/',
    twitterSite: '@FlowFuseinc',
    twitterCard: 'summary_large_image',
  })
  defineOgImage('GiftShare', {})
}
</script>

<template>
  <div class="w-full gift-page">
    <!-- ============================ THE CARD ============================ -->
    <section ref="sceneEl" class="gift-night relative overflow-hidden px-4 sm:px-6 pt-10 pb-16" :style="{ '--gift-top': giftTop }">
      <GiftSnow />
      <!-- Sparkles sit above the card so the burst shows over the present -->
      <GiftSnow ref="snow" :density="0" class="z-20" />

      <div class="relative max-w-screen-xl mx-auto card-shell" :class="{ 'card-is-open': cardOpen, 'card-landed': cardLanded }">
        <!-- Inside of the card -->
        <div class="card-inside">
          <img :src="holly" alt="" class="holly holly-tl" aria-hidden="true">
          <img :src="holly" alt="" class="holly holly-br" aria-hidden="true">

          <div class="card-grid grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-6 lg:gap-12 items-stretch">
            <!-- Steps -->
            <div class="steps-col order-2 lg:order-1 flex flex-col min-w-0">
              <p class="card-eyebrow">The Gift of the Fix</p>
              <h1 class="card-title">Build your present in four steps.</h1>
              <p class="card-lede text-[#6B5A4A] mt-3 mb-6 max-w-lg">Pick your industry, a solution and the size of your operation, and we’ll show what it’s worth to you each year.</p>

              <!-- Bauble step indicator -->
              <ol class="baubles" aria-label="Steps">
                <li v-for="s in STEPS" :key="s.n">
                  <button
                    type="button"
                    class="bauble"
                    :class="{ on: step === s.n, done: step > s.n || (s.n === 1 && industry) || (s.n === 2 && useCase) }"
                    :aria-current="step === s.n ? 'step' : undefined"
                    :disabled="(s.n >= 2 && !industry) || (s.n >= 3 && !useCase) || opening"
                    @click="go(s.n)"
                  >
                    <span class="sr-only">Step {{ s.n }}: {{ s.title }}</span>
                    <span aria-hidden="true">{{ s.n }}</span>
                  </button>
                </li>
              </ol>

              <div class="step-panel">
                <h2 class="step-title">{{ STEPS[step - 1]!.title }}</h2>
                <p class="step-hint text-sm text-[#6B5A4A] mb-4">{{ STEPS[step - 1]!.hint }}</p>

                <Transition name="step" mode="out-in">
                  <!-- 1: Industry = wrapping paper -->
                  <div v-if="step === 1" key="s1" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <button
                      v-for="i in INDUSTRIES" :key="i.key" type="button"
                      class="choice" :class="{ picked: industry === i.key }"
                      :aria-pressed="industry === i.key"
                      @click="pickIndustry(i.key)"
                    >
                      <span class="paper" :style="swatch(i.key)" aria-hidden="true" />
                      <span class="flex items-center gap-1.5 font-semibold text-[#2A1A10] text-sm leading-tight">
                        <UIcon :name="i.icon" class="size-4 shrink-0 text-[#A3121F]" />{{ i.label }}
                      </span>
                      <span class="text-xs text-[#8A7764]">{{ i.wrap.name }}</span>
                    </button>
                  </div>

                  <!-- 2: Use case = what's inside, with its ribbon -->
                  <div v-else-if="step === 2" key="s2" class="grid sm:grid-cols-2 gap-3">
                    <button
                      v-for="u in USE_CASES" :key="u.key" type="button"
                      class="choice choice-row" :class="{ picked: useCase === u.key }"
                      :aria-pressed="useCase === u.key"
                      @click="pickUseCase(u.key)"
                    >
                      <span class="ribbon-swatch" :style="{ '--rib': u.ribbon }" aria-hidden="true" />
                      <span class="min-w-0">
                        <span class="flex items-center gap-1.5 font-semibold text-[#2A1A10] text-sm">
                          <UIcon :name="u.icon" class="size-4 shrink-0 text-[#1F4D33]" />{{ u.label }}
                        </span>
                        <span class="block text-xs text-[#8A7764] mt-0.5">{{ u.fix }}</span>
                      </span>
                    </button>
                  </div>

                  <!-- 3: Size -->
                  <div v-else-if="step === 3" key="s3" class="size-fields flex flex-col gap-5">
                    <label v-for="f in fields" :key="f.key" class="block">
                      <span class="flex justify-between items-baseline gap-3 mb-1.5">
                        <span class="text-sm font-semibold text-[#2A1A10]">{{ f.label }}</span>
                        <input v-model.number="f.model.value" type="number" :min="f.min" :max="f.max" class="num-input" :aria-label="f.label">
                      </span>
                      <input
                        v-model.number="f.model.value" type="range" :min="f.min" :max="f.max" class="candy-range w-full"
                        :style="{ '--pct': ((f.model.value - f.min) / (f.max - f.min) * 100) + '%' }"
                        :aria-label="f.label + ' slider'"
                      >
                    </label>
                    <label class="block">
                      <span class="flex justify-between items-baseline gap-3 mb-1">
                        <span class="text-sm font-semibold text-[#2A1A10]">Cost of one hour of unplanned stop</span>
                        <span class="flex items-center gap-1 text-[#2A1A10]">$<input v-model.number="costPerHour" type="number" min="1000" step="1000" class="num-input w-28" aria-label="Cost of one hour of unplanned stop in dollars" @input="costTouched = true"></span>
                      </span>
                      <span v-if="ind" class="block text-xs text-[#8A7764]">{{ ind.costNote }}</span>
                    </label>
                  </div>

                  <!-- 4: Gift tag -->
                  <div v-else key="s4" class="flex flex-col gap-4">
                    <label class="block">
                      <span class="text-sm font-semibold text-[#2A1A10]">Your name</span>
                      <input v-model="name" type="text" maxlength="60" autocomplete="name" class="text-input mt-1" placeholder="Optional">
                    </label>
                    <label class="block">
                      <span class="text-sm font-semibold text-[#2A1A10]">Company</span>
                      <input v-model="company" type="text" maxlength="60" autocomplete="organization" class="text-input mt-1" placeholder="Optional, and it goes on the tag">
                    </label>
                  </div>
                </Transition>
              </div>

              <div class="step-actions mt-6 flex flex-wrap items-center gap-3">
                <button v-if="step > 1" type="button" class="btn-ghost" :disabled="opening" @click="go(step - 1)">Back</button>
                <button v-if="step < 4" type="button" class="btn-red" :disabled="!canNext" @click="go(step + 1)">
                  Next <UIcon name="i-lucide-arrow-right" class="size-4" />
                </button>
                <button v-else type="button" class="btn-red btn-unwrap" :disabled="!industry || !useCase || opening" @click="unwrap">
                  <UIcon name="i-lucide-gift" class="size-5" /> Unwrap my present
                </button>
              </div>
            </div>

            <!-- Present -->
            <div class="present-col order-1 lg:order-2 relative min-w-0">
              <div ref="stageEl" class="present-stage">
                <GiftPresent
                  :wrap="ind?.wrap ?? null"
                  :ribbon="uc?.ribbon ?? null"
                  :scale="presentScale"
                  :tag="tagText"
                  :pulse="pulse"
                  :opening="opening"
                  @opened="onOpened"
                />
                <Transition name="note">
                  <div v-if="opened" class="pop-note" aria-live="polite">
                    <span class="pop-note-small">Your fix is worth</span>
                    <span class="pop-note-big">{{ fmtShort(shown) }}</span>
                    <span class="pop-note-small">a year</span>
                  </div>
                </Transition>
              </div>
              <p class="text-center text-xs text-[#8A7764] -mt-2">
                <span v-if="!opened">Drag the present to spin it.</span>
                <span v-else>Your full breakdown is just below.</span>
              </p>
            </div>
          </div>
        </div>

        <!-- Front cover of the card, which swings open -->
        <div class="card-cover" :aria-hidden="cardOpen" :inert="cardOpen || undefined">
          <div class="cover-front">
            <div class="cover-frame">
              <p class="cover-kicker">Season’s greetings from FlowFuse</p>
              <p class="cover-title">The Gift of the Fix</p>
              <div class="cover-wreath" aria-hidden="true">
                <span v-for="n in 14" :key="n" class="leaf" :style="{ transform: `rotate(${n * 360 / 14}deg) translateY(-62px) rotate(${n % 2 ? 30 : -30}deg)` }" />
                <span v-for="n in 7" :key="'b' + n" class="berry" :style="{ transform: `rotate(${n * 360 / 7 + 12}deg) translateY(-56px)` }" />
                <span class="wreath-bow" />
              </div>
              <p class="cover-sub">A present wrapped with your own numbers.</p>
              <button type="button" class="btn-gold" @click="openCard">
                Open your card <UIcon name="i-lucide-arrow-right" class="size-4" />
              </button>
            </div>
          </div>
          <div class="cover-back" aria-hidden="true" />
        </div>
      </div>
    </section>

    <!-- ============================ INSIDE THE PRESENT ============================ -->
    <section v-if="opened" ref="resultEl" class="gift-result px-4 sm:px-6 py-16">
      <div class="max-w-screen-lg mx-auto">
        <div class="letter">
          <img :src="holly" alt="" class="holly holly-tr" aria-hidden="true">
          <p class="card-eyebrow">Inside your present</p>
          <p class="letter-dear">Dear {{ name.trim() || (company.trim() ? `${company.trim()} team` : `${ind?.label} team`) }},</p>
          <h2 class="letter-headline">
            Your {{ uc?.label }} fix is worth an estimated <span class="text-[#A3121F] whitespace-nowrap">{{ fmtMoney(shown) }}</span> a year.
          </h2>

          <div class="grid sm:grid-cols-3 gap-3 my-8">
            <div class="stat">
              <span class="stat-label">Pays for itself in</span>
              <span class="stat-value">{{ result.payback }}</span>
            </div>
            <div class="stat">
              <span class="stat-label">Return on investment</span>
              <span class="stat-value">{{ multipleLabel(result.multiple) }}</span>
            </div>
            <div class="stat">
              <span class="stat-label">Engineering hours back</span>
              <span class="stat-value">{{ result.hoursBack.toLocaleString('en-US') }} a year</span>
            </div>
          </div>

          <div class="grid lg:grid-cols-[1.3fr_1fr] gap-10">
            <div>
              <h3 class="letter-h3">Where the value comes from</h3>
              <ul class="flex flex-col gap-4">
                <li v-for="l in result.lines" :key="l.key">
                  <div class="flex justify-between gap-3 items-baseline">
                    <span class="font-semibold text-[#2A1A10]">{{ l.label }}</span>
                    <span class="font-semibold text-[#2A1A10] tabular-nums">{{ fmtMoney(l.value) }}</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill" :style="{ width: (l.value / maxLine * 100) + '%', background: BAR_COLORS[l.key] }" /></div>
                  <p class="text-xs text-[#8A7764] mt-1">{{ l.sub }}</p>
                </li>
              </ul>
            </div>
            <div>
              <h3 class="letter-h3">What’s in the box</h3>
              <ul class="flex flex-col gap-2.5 mb-6">
                <li v-for="item in uc?.inside" :key="item" class="flex gap-2 text-[#2A1A10]">
                  <UIcon name="i-lucide-gift" class="size-5 shrink-0 text-[#A3121F] mt-0.5" />{{ item }}
                </li>
              </ul>
              <p class="text-sm text-[#6B5A4A]">
                See how it works for <NuxtLink :to="ind?.href" class="underline text-[#1F4D33]">{{ ind?.label }}</NuxtLink>
                and <NuxtLink :to="uc?.href" class="underline text-[#1F4D33]">{{ uc?.label }}</NuxtLink>.
              </p>
            </div>
          </div>

          <div class="mt-10 flex flex-wrap gap-3">
            <button type="button" class="btn-red" :disabled="pdfBusy" @click="requestPdf">
              <UIcon name="i-lucide-file-down" class="size-4" /> {{ pdfBusy ? 'Wrapping your PDF…' : pdfSent ? 'Download it again' : 'Get your PDF' }}
            </button>
            <button type="button" class="btn-ghost" @click="copyLink">
              <UIcon :name="copied ? 'i-lucide-check' : 'i-lucide-link'" class="size-4" /> {{ copied ? 'Link copied' : 'Copy a link to this present' }}
            </button>
            <button type="button" class="btn-ghost" @click="rewrap">
              <UIcon name="i-lucide-rotate-ccw" class="size-4" /> Wrap a different one
            </button>
          </div>

          <div class="share-row">
            <span class="share-label">Share your present</span>
            <button
              v-for="n in NETWORKS" :key="n.key" type="button" class="share-btn"
              :aria-label="`Share on ${n.label}`" :title="`Share on ${n.label}`" @click="shareOn(n.key)"
            >
              <component :is="n.icon" class="size-4" />
            </button>
            <button type="button" class="btn-ghost share-image" :disabled="imageBusy" @click="saveImage">
              <UIcon name="i-lucide-image-down" class="size-4" /> {{ imageBusy ? 'Making your image…' : 'Download an image to post' }}
            </button>
          </div>
          <p class="mt-2 text-xs text-[#8A7764]">Shared links show your numbers but never your name or company.</p>

          <p v-if="pdfSent" class="mt-4 text-sm text-[#1F4D33]" role="status">
            <UIcon name="i-lucide-check" class="size-4 align-[-3px]" /> Your PDF is in your downloads. Bring it to the call below.
          </p>

          <GiftPdfGate ref="gate" :input="input" :result="result" :share-url="shareUrl" @unlocked="onUnlocked" />

          <details class="mt-8 text-sm text-[#6B5A4A]">
            <summary class="cursor-pointer font-semibold text-[#2A1A10]">How we worked it out</summary>
            <ul class="list-disc pl-5 mt-3 flex flex-col gap-1.5">
              <li v-if="ind">{{ ind.label }}: each of your {{ ind.lineNoun.toLowerCase() }} loses {{ ind.stopHoursPerLine }} hours a year to unplanned stops before the fix, and {{ uc?.label }} removes {{ Math.round((uc?.downtimeCut ?? 0) * 100) }}% of them. {{ ind.costNote }}</li>
              <li v-for="a in ASSUMPTIONS" :key="a">{{ a }}</li>
              <li>This is a directional estimate for planning, not a quote or a guarantee. The <NuxtLink to="/resources/roi-calculator/" class="underline">ROI calculator</NuxtLink> shows every source.</li>
            </ul>
          </details>
        </div>
      </div>
    </section>

    <!-- ============================ BOOK ============================ -->
    <section v-if="opened" class="gift-book px-4 sm:px-6 pb-20">
      <div class="max-w-screen-lg mx-auto grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p class="card-eyebrow" style="color: #E8C46A">Talk to us</p>
          <h2 class="text-white text-3xl sm:text-4xl leading-tight font-serif italic">Book 30 minutes and we’ll build this against your own lines.</h2>
          <p class="text-indigo-100 mt-4 max-w-md">Bring your PDF and we’ll check the numbers against your real lines and sites.</p>
          <div class="mt-6">
            <CtaBookDemo variant="highlight" position="gift-of-the-fix" />
          </div>
        </div>
        <div class="bg-white rounded-xl p-2 shadow-xl">
          <HubSpotMeetings />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.gift-page {
  --cream: #FBF6EC;
  --ink: #2A1A10;
  --gold: #C9A13B;
  --gold-hi: #F3DB93;
  --red: #A3121F;
  --green: #1F4D33;
}

/* Night sky behind the card */
.gift-night {
  background:
    radial-gradient(ellipse 70% 50% at 50% 0%, rgb(232 196 106 / .14), transparent 70%),
    linear-gradient(180deg, #0E2A1C 0%, #12233F 100%);
  min-height: 720px;
}

/* ── The card: inside, and a cover that swings open from the left ── */
.card-shell { perspective: 2400px; }
.card-inside {
  position: relative;
  background:
    radial-gradient(circle at 20% 10%, rgb(255 255 255 / .7), transparent 40%),
    var(--cream);
  border-radius: 10px;
  padding: 40px 24px 32px;
  box-shadow: 0 30px 80px rgb(0 0 0 / .45);
  outline: 2px solid var(--gold);
  outline-offset: -12px;
}
.card-inside::before {
  content: '';
  position: absolute;
  inset: 16px;
  border: 1px solid color-mix(in srgb, var(--gold) 60%, transparent);
  border-radius: 4px;
  pointer-events: none;
}
@media (min-width: 640px) { .card-inside { padding: 48px 48px 40px; } }

.card-cover {
  position: absolute;
  inset: 0;
  transform-origin: 0 50%;
  transform-style: preserve-3d;
  transition: transform 1400ms cubic-bezier(.45, .05, .2, 1), visibility 0s linear 1400ms;
  z-index: 5;
}
.card-is-open .card-cover { transform: rotateY(-172deg); visibility: hidden; }
.cover-front, .cover-back {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  backface-visibility: hidden;
}
.cover-front {
  background:
    radial-gradient(circle at 30% 20%, rgb(255 255 255 / .12), transparent 45%),
    radial-gradient(circle at 80% 90%, rgb(0 0 0 / .25), transparent 50%),
    #8E1019;
  box-shadow: 0 30px 80px rgb(0 0 0 / .45);
  display: flex;
  padding: 18px;
}
.cover-back {
  transform: rotateY(180deg);
  background: repeating-linear-gradient(45deg, #F4EBDC 0 14px, #EFE3CC 14px 28px);
}
.cover-frame {
  flex: 1;
  border: 2px solid var(--gold);
  outline: 1px solid color-mix(in srgb, var(--gold) 60%, transparent);
  outline-offset: 6px;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px;
  gap: 18px;
}
.cover-kicker {
  color: var(--gold-hi);
  letter-spacing: .22em;
  text-transform: uppercase;
  font-size: 12px;
  font-weight: 600;
}
.cover-title {
  font-family: Georgia, 'Times New Roman', serif;
  font-style: italic;
  font-weight: 700;
  font-size: clamp(2.6rem, 7vw, 5rem);
  line-height: 1;
  /* background-clip: text only paints inside the box, and the italic f's hook and tail
     reach past it, so give the glyphs room on every side */
  padding: .18em .22em .22em;
  background: linear-gradient(100deg, #B8892A 0%, #F6E3A2 35%, #C9A13B 55%, #FFF1C2 75%, #B8892A 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: foil 6s ease-in-out infinite;
  filter: drop-shadow(0 2px 0 rgb(0 0 0 / .25));
}
.cover-sub { color: #F4EBDC; max-width: 26rem; font-family: Georgia, serif; font-style: italic; font-size: 1.1rem; }
/* On a phone the card is tall, so the cover's message sits near the top */
@media (max-width: 1023px) { .cover-frame { justify-content: flex-start; padding-top: 72px; } }

/* Wreath on the cover */
.cover-wreath { position: relative; width: 150px; height: 150px; }
.cover-wreath .leaf, .cover-wreath .berry, .wreath-bow { position: absolute; left: 50%; top: 50%; }
.cover-wreath .leaf {
  width: 34px; height: 16px; margin: -8px 0 0 -17px;
  background: linear-gradient(135deg, #3E9A5C, #1F4D33);
  border-radius: 0 100% 0 100%;
}
.cover-wreath .berry {
  width: 11px; height: 11px; margin: -5.5px 0 0 -5.5px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #FF8A7B, #C8102E 60%);
}
.wreath-bow {
  width: 46px; height: 26px; margin: 48px 0 0 -23px;
  background:
    radial-gradient(circle at 50% 50%, var(--gold-hi) 0 6px, transparent 7px),
    radial-gradient(ellipse 12px 9px at 12px 50%, transparent 5px, var(--gold) 6px, transparent 12px),
    radial-gradient(ellipse 12px 9px at 34px 50%, transparent 5px, var(--gold) 6px, transparent 12px);
}

/* ── Card typography ── */
.card-eyebrow {
  color: var(--red);
  letter-spacing: .18em;
  text-transform: uppercase;
  font-size: 12px;
  font-weight: 700;
}
.card-title, .letter-headline, .step-title, .letter-h3, .letter-dear, .font-serif {
  font-family: Georgia, 'Times New Roman', serif;
}
.card-title {
  color: var(--ink);
  font-style: italic;
  font-weight: 700;
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
  line-height: 1.1;
  margin-top: .4rem;
}
.step-title { color: var(--green); font-style: italic; font-weight: 700; font-size: 1.35rem; }

/* Holly corners */
.holly { position: absolute; width: 74px; height: 74px; pointer-events: none; z-index: 1; }
.holly-tl { left: 2px; top: 2px; transform: rotate(-20deg); }
.holly-br { right: 2px; bottom: 2px; transform: rotate(160deg); }
.holly-tr { right: 6px; top: 6px; transform: rotate(70deg); }

/* Baubles as the step indicator */
.baubles { display: flex; gap: 14px; margin-bottom: 18px; list-style: none; padding: 0; }
.bauble {
  position: relative;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff 0 3px, #E9DFCC 4px, #CDBE9F 100%);
  color: #8A7764;
  font-weight: 700;
  font-size: 14px;
  display: grid;
  place-items: center;
  transition: transform 200ms ease;
  cursor: pointer;
}
.bauble::before {
  content: '';
  position: absolute;
  top: -6px; left: 50%;
  width: 10px; height: 7px; margin-left: -5px;
  background: linear-gradient(90deg, #A88B3E, #F3DB93, #A88B3E);
  border-radius: 2px 2px 0 0;
}
.bauble.done { background: radial-gradient(circle at 35% 30%, #fff 0 3px, #3E9A5C 5px, #1F4D33 100%); color: #fff; }
.bauble.on { background: radial-gradient(circle at 35% 30%, #fff 0 3px, #E63946 5px, #8E1019 100%); color: #fff; transform: scale(1.12); }
.bauble:disabled { cursor: not-allowed; opacity: .6; }
.bauble:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }

.step-panel { min-height: 300px; }

/* Choice cards */
.choice {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  padding: 10px;
  border-radius: 8px;
  background: #fff;
  border: 1.5px solid #E6DAC3;
  transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
  cursor: pointer;
}
.choice:hover { transform: translateY(-2px); box-shadow: 0 6px 14px rgb(60 30 10 / .12); }
.choice.picked { border-color: var(--red); box-shadow: 0 0 0 2px color-mix(in srgb, var(--red) 25%, transparent); }
.choice:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
.choice-row { flex-direction: row; align-items: flex-start; gap: 10px; }
.paper { display: block; height: 54px; border-radius: 5px; box-shadow: inset 0 0 0 1px rgb(0 0 0 / .1); }
.ribbon-swatch {
  flex: 0 0 22px;
  height: 44px;
  border-radius: 3px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--rib) 70%, #000), var(--rib) 25%, color-mix(in srgb, var(--rib) 50%, #fff) 50%, var(--rib) 75%, color-mix(in srgb, var(--rib) 70%, #000));
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%);
}

/* Inputs */
.num-input, .text-input {
  border: 1.5px solid #E0D3B8;
  border-radius: 6px;
  background: #fff;
  color: var(--ink);
  padding: 4px 8px;
}
.num-input { width: 5.5rem; text-align: right; font-variant-numeric: tabular-nums; }
.text-input { width: 100%; padding: 9px 12px; }
.num-input:focus, .text-input:focus { outline: 2px solid var(--gold); border-color: var(--gold); }

/* Candy-cane slider */
.candy-range {
  -webkit-appearance: none;
  appearance: none;
  height: 10px;
  border-radius: 999px;
  background:
    linear-gradient(90deg, transparent var(--pct), #E9DFCC var(--pct)),
    repeating-linear-gradient(-45deg, #C8102E 0 8px, #fff 8px 16px);
  cursor: pointer;
}
.candy-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 22px; height: 22px; border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff 0 2px, #F3DB93 4px, #B8892A 100%);
  box-shadow: 0 2px 4px rgb(0 0 0 / .3);
}
.candy-range::-moz-range-thumb {
  width: 22px; height: 22px; border: 0; border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff 0 2px, #F3DB93 4px, #B8892A 100%);
}

/* Buttons */
.btn-red, .btn-ghost, .btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  font-weight: 600;
  transition: transform 150ms ease, background 150ms ease, opacity 150ms ease;
  cursor: pointer;
}
.btn-red { background: var(--red); color: #fff; box-shadow: 0 4px 0 #6E0B14; }
.btn-red:hover:not(:disabled) { background: #B8141F; transform: translateY(-1px); }
.btn-ghost { background: transparent; color: var(--ink); border: 1.5px solid #D8C8A8; }
.btn-ghost:hover:not(:disabled) { background: #fff; }
.share-row { margin-top: 20px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.share-label { font-size: .875rem; font-weight: 600; color: var(--ink); margin-right: 4px; }
.share-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 999px;
  background: #1F4D33; color: #fff; cursor: pointer;
  transition: background 150ms ease, transform 150ms ease;
}
.share-btn:hover { background: #A3121F; transform: translateY(-1px); }
.share-image { padding-top: 9px; padding-bottom: 9px; }
.btn-gold { background: linear-gradient(100deg, #B8892A, #F3DB93 50%, #C9A13B); color: #3B2414; box-shadow: 0 4px 0 #7A5A16; }
.btn-gold:hover { transform: translateY(-1px); }
.btn-red:disabled, .btn-ghost:disabled { opacity: .45; cursor: not-allowed; }
.btn-unwrap { padding: 13px 24px; font-size: 1.05rem; }

/* Present stage and the note that pops out of the box */
.present-stage { position: relative; height: 380px; }
@media (max-width: 640px) { .present-stage { height: 320px; } }
.pop-note {
  position: absolute;
  left: 50%;
  top: 12%;
  transform: translateX(-50%) rotate(-3deg);
  background: var(--cream);
  border: 1.5px solid var(--gold);
  border-radius: 6px;
  padding: 12px 22px;
  text-align: center;
  box-shadow: 0 12px 30px rgb(0 0 0 / .25);
  font-family: Georgia, serif;
  z-index: 3;
}
.pop-note-small { display: block; font-style: italic; color: #6B5A4A; font-size: .9rem; }
.pop-note-big { display: block; color: var(--red); font-weight: 700; font-size: 2.4rem; line-height: 1.1; font-variant-numeric: tabular-nums; }

/* ── Inside the present: a letter on card stock ── */
.gift-result { background: linear-gradient(180deg, #12233F 0%, #1A2E52 100%); }
.letter {
  position: relative;
  background: var(--cream);
  border-radius: 10px;
  padding: 40px 24px;
  outline: 2px solid var(--gold);
  outline-offset: -12px;
  box-shadow: 0 30px 80px rgb(0 0 0 / .4);
}
@media (min-width: 640px) { .letter { padding: 56px; } }
.letter-dear { font-style: italic; color: #6B5A4A; font-size: 1.25rem; margin-top: 10px; }
.letter-headline { color: var(--ink); font-weight: 700; font-size: clamp(1.6rem, 3.2vw, 2.4rem); line-height: 1.2; margin-top: 6px; }
.letter-h3 { color: var(--green); font-style: italic; font-weight: 700; font-size: 1.3rem; margin-bottom: 14px; }
.stat {
  border: 1px solid color-mix(in srgb, var(--gold) 70%, transparent);
  border-radius: 8px;
  background: #fff;
  padding: 14px 16px;
}
.stat-label { display: block; text-transform: uppercase; letter-spacing: .1em; font-size: 11px; color: #8A7764; font-weight: 600; }
.stat-value { display: block; color: var(--ink); font-size: 1.3rem; font-weight: 700; margin-top: 4px; }
.bar-track { height: 10px; border-radius: 999px; background: #EFE6D4; margin-top: 6px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 999px; transition: width 900ms cubic-bezier(.2, .9, .25, 1); }

.gift-book { background: #1A2E52; }

/* ── What's written inside the card fades in slowly once it opens ── */
.steps-col > *, .present-col > * {
  opacity: 0;
  transform: translateY(8px);
}
.card-is-open .steps-col > *, .card-is-open .present-col > * {
  opacity: 1;
  transform: none;
  transition: opacity 1100ms ease, transform 1100ms ease;
}
/* Phones: the cover swings away first, then the writing appears line by line */
.card-is-open .present-col > * { transition-delay: 500ms; }
.card-is-open .steps-col > :nth-child(1) { transition-delay: 700ms; }
.card-is-open .steps-col > :nth-child(2) { transition-delay: 820ms; }
.card-is-open .steps-col > :nth-child(3) { transition-delay: 940ms; }
.card-is-open .steps-col > :nth-child(4) { transition-delay: 1060ms; }
.card-is-open .steps-col > :nth-child(5) { transition-delay: 1180ms; }
.card-is-open .steps-col > :nth-child(n+6) { transition-delay: 1300ms; }

/* ── Desktop: the card fills the window below the site header ── */
@media (min-width: 1024px) {
  .gift-night {
    display: flex;
    height: calc(100svh - var(--gift-top, 110px));
    min-height: 620px;
    padding: 24px 32px;
  }
  /* Closed, the card is centred: only its right half (the cover) is showing. Open, it
     slides over so the two-page spread is centred. */
  .card-shell {
    flex: 1;
    width: 100%;
    max-width: 1760px;
    transform: translateX(-25%);
    transition: transform 1300ms cubic-bezier(.45, .05, .2, 1);
  }
  .card-shell.card-is-open { transform: none; }

  /* The inside is two pages: the steps on the left, the present on the right */
  .card-inside { height: 100%; display: flex; flex-direction: column; padding: 0; background: none; box-shadow: none; outline: none; }
  .card-inside::before { display: none; }
  .card-grid { flex: 1; min-height: 0; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); gap: 0; }
  .steps-col, .present-col, .cover-back {
    position: relative;
    padding: 40px 56px 34px;
    background: radial-gradient(circle at 20% 10%, rgb(255 255 255 / .7), transparent 40%), var(--cream);
    outline: 2px solid var(--gold);
    outline-offset: -12px;
  }
  /* A hairline inside the gold border, and a soft shadow where each page meets the spine */
  .steps-col, .cover-back {
    border-radius: 10px 0 0 10px;
    box-shadow: inset 0 0 0 16px transparent, inset -44px 0 40px -40px rgb(60 30 10 / .28), 0 30px 80px rgb(0 0 0 / .45);
  }
  .present-col {
    border-radius: 0 10px 10px 0;
    box-shadow: inset 44px 0 40px -40px rgb(60 30 10 / .28), 0 30px 80px rgb(0 0 0 / .45);
  }
  .steps-col::after, .present-col::after, .cover-back::after {
    content: '';
    position: absolute;
    inset: 16px;
    border: 1px solid color-mix(in srgb, var(--gold) 60%, transparent);
    border-radius: 4px;
    pointer-events: none;
  }
  .steps-col { min-height: 0; visibility: hidden; opacity: 0; }
  /* The left page itself swaps in at once (it matches the inside of the cover); only the
     writing on it fades, line by line, after the cover has landed */
  .card-landed .steps-col { visibility: visible; opacity: 1; }
  .card-is-open:not(.card-landed) .steps-col > * { opacity: 0; transform: translateY(8px); transition: none; }
  .card-landed .steps-col > :nth-child(1) { transition-delay: 0ms; }
  .card-landed .steps-col > :nth-child(2) { transition-delay: 140ms; }
  .card-landed .steps-col > :nth-child(3) { transition-delay: 280ms; }
  .card-landed .steps-col > :nth-child(4) { transition-delay: 420ms; }
  .card-landed .steps-col > :nth-child(5) { transition-delay: 560ms; }
  .card-landed .steps-col > :nth-child(n+6) { transition-delay: 700ms; }
  /* The present fades in while the cover is still swinging off it */
  .card-is-open .present-col > * { transition-delay: 250ms; }
  .card-shell:not(.card-landed) .holly-tl { opacity: 0; }
  .holly-tl { left: 6px; top: 6px; }
  .holly-br { right: 6px; bottom: 6px; }

  /* The cover is hinged on the spine and comes to rest flat over the left page */
  .card-cover { left: 50%; }
  .cover-front { border-radius: 0 10px 10px 0; }
  .card-is-open .card-cover { transform: rotateY(-180deg); visibility: visible; transition: transform 1300ms cubic-bezier(.45, .05, .2, 1); }
  .card-landed .card-cover { visibility: hidden; }
  .cover-back { position: absolute; background-image: radial-gradient(circle at 80% 10%, rgb(255 255 255 / .7), transparent 40%); background-color: var(--cream); }
  /* A tall step scrolls inside the card rather than pushing it off screen */
  .step-panel { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 8px 4px 4px; margin: -4px -8px -4px -4px; }
  .step-actions { margin-top: 18px; }
  .present-col { display: flex; flex-direction: column; min-height: 0; }
  .present-stage { flex: 1; height: auto; min-height: 0; }
}
/* Shorter desktop windows: tighten the type so the steps keep their room */
@media (min-width: 1024px) and (max-height: 900px) {
  .steps-col, .present-col { padding: 30px 48px 26px; }
  .card-title { font-size: clamp(1.7rem, 2.4vw, 2.1rem); }
  /* The step titles carry the instructions, so the intro can go */
  .card-lede { display: none; }
  .card-title { margin-bottom: 14px; }
  .baubles { margin-bottom: 10px; }
  .step-title { font-size: 1.2rem; }
  .step-hint { margin-bottom: 10px; }
  .size-fields { gap: 12px; }
}
@media (min-width: 1024px) and (max-height: 800px) {
  .steps-col, .present-col { padding: 24px 40px 20px; }
  .card-title { font-size: 1.55rem; margin-top: 2px; }
  .gift-night { padding: 16px 24px; }
}

/* Transitions */
.step-enter-active, .step-leave-active { transition: opacity 220ms ease, transform 220ms ease; }
.step-enter-from { opacity: 0; transform: translateX(16px); }
.step-leave-to { opacity: 0; transform: translateX(-16px); }
.note-enter-active { transition: opacity 500ms ease 200ms, transform 700ms cubic-bezier(.2, 1.4, .4, 1) 200ms; }
.note-enter-from { opacity: 0; transform: translateX(-50%) translateY(120px) rotate(4deg) scale(.6); }

@keyframes foil {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@media (prefers-reduced-motion: reduce) {
  .card-cover, .step-enter-active, .step-leave-active, .note-enter-active, .bar-fill { transition: none; }
  .steps-col > *, .present-col > * { transition: none !important; transform: none !important; }
  .cover-title { animation: none; }
}
</style>
