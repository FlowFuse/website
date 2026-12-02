<script setup lang="ts">
// A Christmas present drawn in CSS 3D: five box faces, a five-face lid, satin
// ribbon on every face, a standing bow and a hanging gift tag. No WebGL, so it
// renders on every device and costs nothing to load. Opened, it shows a heap of gold
// coins inside, because the present is the money the fix saves.
//
// The page drives it: `wrap` and `ribbon` arrive as the visitor picks an industry
// and use case, `scale` grows with their operation, `pulse` makes it hop on each
// choice, and `opening` plays the unwrap (shake, lid off, light from inside).
import { wrapTile, KRAFT } from '../../lib/gift-wrap-patterns'
import type { WrapPattern } from '../../lib/gift-of-the-fix'

const props = withDefaults(defineProps<{
  wrap?: { base: string, ink: string, accent: string, pattern: WrapPattern } | null
  ribbon?: string | null
  scale?: number
  tag?: string | null
  pulse?: number
  opening?: boolean
}>(), { wrap: null, ribbon: null, scale: 1, tag: null, pulse: 0, opening: false })

const emit = defineEmits<{ opened: [] }>()

const W = 210, D = 210, H = 150, LID = 42, LIP = 14
const RIBBON_W = 30

const paper = computed(() => props.wrap
  ? wrapTile(props.wrap.pattern, props.wrap.base, props.wrap.ink, props.wrap.accent)
  : KRAFT)

// Satin: a dark edge, the colour, a soft highlight off-centre, then the colour again.
function satin (c: string, dir: '90deg' | '0deg') {
  const half = RIBBON_W / 2
  return `linear-gradient(${dir}, transparent calc(50% - ${half}px), color-mix(in srgb, ${c} 70%, #000) calc(50% - ${half}px), ${c} calc(50% - ${half - 4}px), color-mix(in srgb, ${c} 55%, #fff) calc(50% - 3px), ${c} calc(50% + ${half - 6}px), color-mix(in srgb, ${c} 70%, #000) calc(50% + ${half}px), transparent calc(50% + ${half}px))`
}

const ribbonColor = computed(() => props.ribbon ?? '#F4EBDC')
const showRibbon = computed(() => !!props.ribbon || !props.wrap)

// Twine on kraft paper before anything is chosen; satin once a use case is picked.
// The lid shows the paper's colour with a light snowfall rather than its pictures: the
// sides are too short to hold a whole picture, and the top is only ever seen at a steep
// angle, under the ribbon cross. The sides also get a gold trim. The pictures stay on the
// box's sides, where they're seen straight on.
const band = computed(() => {
  if (!props.wrap) return null
  const { base, accent } = props.wrap
  const snow = (x: number, y: number) => `radial-gradient(circle at ${x}px ${y}px, rgb(255 255 255 / .7) 0 1.4px, transparent 2px)`
  return {
    image: [
      `linear-gradient(180deg, ${accent} 0 3px, transparent 3px calc(100% - 4px), ${accent} calc(100% - 4px))`,
      snow(10, 14), snow(30, 26), snow(48, 12), snow(64, 30),
      `linear-gradient(180deg, color-mix(in srgb, ${base} 88%, #fff), ${base})`,
    ],
    sizes: ['100% 100%', '72px 42px', '72px 42px', '72px 42px', '72px 42px', '100% 100%'],
    repeats: ['no-repeat', 'repeat', 'repeat', 'repeat', 'repeat', 'no-repeat'],
  }
})

function faceBg (opts: { vertical?: boolean, horizontal?: boolean, band?: 'side' | 'top' }) {
  const layers: string[] = []
  if (showRibbon.value) {
    const c = props.ribbon ? ribbonColor.value : '#E9DCC4'
    if (opts.vertical) layers.push(props.ribbon ? satin(c, '90deg') : `linear-gradient(90deg, transparent calc(50% - 3px), ${c} calc(50% - 3px), ${c} calc(50% + 3px), transparent calc(50% + 3px))`)
    if (opts.horizontal) layers.push(props.ribbon ? satin(c, '0deg') : `linear-gradient(0deg, transparent calc(50% - 3px), ${c} calc(50% - 3px), ${c} calc(50% + 3px), transparent calc(50% + 3px))`)
  }
  if (opts.band && band.value) {
    const b = band.value
    const skip = opts.band === 'top' ? 1 : 0   // the top has no trim
    return {
      backgroundImage: [...layers, ...b.image.slice(skip)].join(','),
      backgroundSize: [...layers.map(() => '100% 100%'), ...b.sizes.slice(skip)].join(','),
      backgroundRepeat: [...layers.map(() => 'no-repeat'), ...b.repeats.slice(skip)].join(','),
    }
  }
  layers.push(paper.value.image)
  const sizes = layers.map((_, i) => i === layers.length - 1 ? paper.value.size : '100% 100%')
  return { backgroundImage: layers.join(','), backgroundSize: sizes.join(','), backgroundRepeat: layers.map((_, i) => i === layers.length - 1 ? 'repeat' : 'no-repeat').join(',') }
}

type Face = { key: string, w: number, h: number, t: string, shade: number, bg: Record<string, string> }

const boxFaces = computed<Face[]>(() => [
  { key: 'front', w: W, h: H, t: `rotateY(0deg) translateZ(${D / 2}px)`, shade: 0, bg: faceBg({ vertical: true }) },
  { key: 'back', w: W, h: H, t: `rotateY(180deg) translateZ(${D / 2}px)`, shade: 0.22, bg: faceBg({ vertical: true }) },
  { key: 'right', w: D, h: H, t: `rotateY(90deg) translateZ(${W / 2}px)`, shade: 0.16, bg: faceBg({ vertical: true }) },
  { key: 'left', w: D, h: H, t: `rotateY(-90deg) translateZ(${W / 2}px)`, shade: 0.28, bg: faceBg({ vertical: true }) },
  { key: 'bottom', w: W, h: D, t: `rotateX(-90deg) translateZ(${H / 2}px)`, shade: 0.5, bg: faceBg({}) },
])

// The inside of the box: four walls facing inwards, so the far walls stay solid from
// every angle once the lid is off (the outer faces hide their backs).
const innerWalls = [
  { key: 'front', w: W, t: `rotateY(0deg) translateZ(${D / 2 - 1}px) rotateY(180deg)` },
  { key: 'back', w: W, t: `rotateY(180deg) translateZ(${D / 2 - 1}px) rotateY(180deg)` },
  { key: 'right', w: D, t: `rotateY(90deg) translateZ(${W / 2 - 1}px) rotateY(180deg)` },
  { key: 'left', w: D, t: `rotateY(-90deg) translateZ(${W / 2 - 1}px) rotateY(180deg)` },
]

// Gold coins piled inside. Each layer sits one coin's thickness above the one below it
// and covers a smaller area, so every coin rests on another and the pile rises in a
// mound from wall to wall to well over the rim. The bottom layer fills the whole box,
// corners included; the layers above narrow to a peak. Negative y is up.
const BED = -H / 2 + 20          // the coin bed, 20px below the rim
const COIN_STEP = 5              // height of one layer
const LAYERS = [999, 88, 74, 60, 46, 34, 22, 10, 0] // reach of each layer (999 = the whole box)
const GX = 24, GZ = 21           // spacing between neighbouring coins
const coins = (() => {
  const out: { t: string, delay: string }[] = []
  let n = 0
  LAYERS.forEach((r, layer) => {
    const y = BED - 3 - layer * COIN_STEP
    const off = layer % 2 ? GX / 2 : 0
    for (let gz = -88; gz <= 88; gz += GZ) {
      const row = Math.round((gz + 88) / GZ)
      for (let gx = -88; gx <= 88; gx += GX) {
        const x = gx + off + (row % 2 ? GX / 2 : 0) + (((n * 37) % 7) - 3)
        const z = gz + (((n * 53) % 7) - 3)
        if (Math.abs(x) > W / 2 - 16 || Math.abs(z) > D / 2 - 16) continue
        if (r < 999 && Math.hypot(x, z) > r + 0.1) continue
        // Lying flat, with only a small tilt, as coins settle on each other
        out.push({
          t: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${90 + ((n * 7) % 13) - 6}deg) rotateY(${((n * 11) % 13) - 6}deg) rotateZ(${(n * 71) % 360}deg)`,
          delay: `${250 + layer * 70 + (n % 6) * 15}ms`,
        })
        n++
      }
    }
  })
  return out
})()

const LW = W + LIP, LD = D + LIP
const lidFaces = computed<Face[]>(() => [
  { key: 'top', w: LW, h: LD, t: `rotateX(90deg) translateZ(${LID / 2}px)`, shade: -0.06, bg: faceBg({ vertical: true, horizontal: true, band: 'top' }) },
  { key: 'front', w: LW, h: LID, t: `rotateY(0deg) translateZ(${LD / 2}px)`, shade: 0.04, bg: faceBg({ vertical: true, band: 'side' }) },
  { key: 'back', w: LW, h: LID, t: `rotateY(180deg) translateZ(${LD / 2}px)`, shade: 0.24, bg: faceBg({ vertical: true, band: 'side' }) },
  { key: 'right', w: LD, h: LID, t: `rotateY(90deg) translateZ(${LW / 2}px)`, shade: 0.18, bg: faceBg({ vertical: true, band: 'side' }) },
  { key: 'left', w: LD, h: LID, t: `rotateY(-90deg) translateZ(${LW / 2}px)`, shade: 0.3, bg: faceBg({ vertical: true, band: 'side' }) },
])

// ── Rotation: a slow turn, plus drag to spin ──
const angle = ref(-32)
const tilt = ref(-18)
let raf = 0
let last = 0
let dragging = false
let dragX = 0
let velocity = 0
let reduced = false

function tick (t: number) {
  const dt = last ? Math.min(64, t - last) : 16
  last = t
  if (!dragging) {
    velocity *= 0.95
    angle.value += (reduced ? 0 : 0.012 * dt) + velocity
  }
  raf = requestAnimationFrame(tick)
}

function onDown (e: PointerEvent) {
  dragging = true
  dragX = e.clientX
  velocity = 0
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
}
function onMove (e: PointerEvent) {
  if (!dragging) return
  const dx = e.clientX - dragX
  dragX = e.clientX
  angle.value += dx * 0.5
  velocity = dx * 0.25
}
function onUp () { dragging = false }

onMounted(() => {
  reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))

// ── Hop on each choice ──
const hopping = ref(false)
watch(() => props.pulse, () => {
  hopping.value = false
  requestAnimationFrame(() => { hopping.value = true })
})

// ── Unwrap: shake, then the lid lifts away and light spills out ──
const phase = ref<'closed' | 'shaking' | 'open'>('closed')
watch(() => props.opening, (o) => {
  if (!o) { phase.value = 'closed'; return }
  if (reduced) { phase.value = 'open'; emit('opened'); return }
  phase.value = 'shaking'
  setTimeout(() => {
    phase.value = 'open'
    setTimeout(() => emit('opened'), 650)
  }, 900)
}, { immediate: true })

const stageScale = computed(() => Math.min(1.25, Math.max(0.78, props.scale)))
</script>

<template>
  <div
    class="gift-stage select-none"
    :class="{ 'is-open': phase === 'open' }"
    role="img"
    :aria-label="tag ? `A wrapped Christmas present with a tag for ${tag}` : 'A wrapped Christmas present'"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
  >
    <div class="gift-rays" aria-hidden="true" />
    <div class="gift-shadow" :style="{ transform: `translateX(-50%) scale(calc(${stageScale} * var(--fit, 1)))` }" aria-hidden="true" />

    <div class="gift-scale" :style="{ transform: `scale(calc(${stageScale} * var(--fit, 1)))` }">
      <div class="gift-hop" :class="{ hop: hopping, shake: phase === 'shaking' }" @animationend="hopping = false">
        <div class="gift-spin" :style="{ transform: `rotateX(${tilt}deg) rotateY(${angle}deg)` }">
          <!-- Box -->
          <div class="gift-group" :style="{ transform: `translateY(${LID / 2}px)` }">
            <div
              v-for="f in boxFaces" :key="'b' + f.key"
              class="gift-face"
              :style="{ width: f.w + 'px', height: f.h + 'px', transform: `translate(-50%, -50%) ${f.t}`, ...f.bg, '--shade': f.shade }"
            />
            <!-- Inside, seen once the lid is off: walls, a bed of coins and a heap on top -->
            <div
              v-for="iw in innerWalls" :key="'i' + iw.key"
              class="gift-face gift-wall-in"
              :style="{ width: iw.w + 'px', height: H + 'px', transform: `translate(-50%, -50%) ${iw.t}` }"
            />
            <div class="gift-face gift-inside" :style="{ width: (W - 2) + 'px', height: (D - 2) + 'px', transform: `translate(-50%, -50%) rotateX(90deg) translateZ(${-BED}px)` }" />
            <div class="gift-coins" aria-hidden="true">
              <span v-for="(c, i) in coins" :key="'c' + i" class="gift-coin" :style="{ '--t': c.t, transitionDelay: c.delay }" />
            </div>
            <!-- Gift tag on the front face -->
            <div v-if="tag" class="gift-tag-wrap" :style="{ transform: `translate(-50%, -50%) translateZ(${D / 2 + 2}px) translate(${W / 2 - 44}px, ${-H / 2 + 26}px)` }">
              <div class="gift-tag">
                <span class="gift-tag-to">To</span>
                <span class="gift-tag-name">{{ tag }}</span>
              </div>
            </div>
          </div>

          <!-- Lid -->
          <div class="gift-group gift-lid" :style="{ '--lid-y': `${-H / 2 + LID / 2 - LID / 2 - 1}px` }">
            <div
              v-for="f in lidFaces" :key="'l' + f.key"
              class="gift-face"
              :style="{ width: f.w + 'px', height: f.h + 'px', transform: `translate(-50%, -50%) ${f.t}`, ...f.bg, '--shade': f.shade }"
            />
            <!-- Bow: two crossed loops standing on the lid, so it reads from every angle -->
            <div v-if="ribbon" class="gift-bow" :style="{ '--rib': ribbonColor, transform: `translateY(${-LID / 2 - 2}px)` }">
              <div v-for="plane in [0, 90]" :key="plane" class="gift-bow-plane" :style="{ transform: `rotateY(${plane}deg)` }">
                <span class="loop l" />
                <span class="loop r" />
                <span class="tail l" />
                <span class="tail r" />
              </div>
              <span class="knot" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gift-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 340px;
  perspective: 1100px;
  perspective-origin: 50% 30%;
  cursor: grab;
  touch-action: pan-y;
}
.gift-stage:active { cursor: grabbing; }
/* Phones: shrink the whole present so it stays inside the card */
@media (max-width: 640px) {
  .gift-stage { --fit: .66; min-height: 300px; }
  .gift-shadow { top: calc(56% + 66px); }
}

.gift-scale {
  position: absolute;
  left: 50%;
  top: 56%;
  transform-style: preserve-3d;
  transition: transform 700ms cubic-bezier(.2, .9, .25, 1.2);
}
.gift-hop, .gift-spin, .gift-group, .gift-bow, .gift-bow-plane { transform-style: preserve-3d; }
.gift-group { position: absolute; left: 0; top: 0; }

.gift-face {
  position: absolute;
  left: 0;
  top: 0;
  backface-visibility: hidden;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / .12);
}
.gift-face::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(0 0 0 / max(0, var(--shade)));
  box-shadow: inset 0 0 40px rgb(255 255 255 / max(0, calc(var(--shade) * -1)));
  pointer-events: none;
}

.gift-wall-in {
  background: linear-gradient(180deg, #9A6A26 0%, #5E3A14 45%, #2E1A0A 100%);
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / .2);
}
/* A bed of coins: offset rows of gold discs under a warm glow */
.gift-inside {
  --coin: radial-gradient(circle at 13px 13px, #FFF1BC 0 3px, #F2C649 4px 8px, #B98420 9px 11px, transparent 12px);
  background:
    radial-gradient(circle at 50% 50%, rgb(255 244 200 / .6), transparent 62%),
    var(--coin) 0 0 / 26px 26px,
    var(--coin) 13px 13px / 26px 26px,
    #7A4E12;
  opacity: 0;
  transition: opacity 400ms ease 200ms;
}
.is-open .gift-inside { opacity: 1; }

/* The heap: flat discs that rise into place as the lid comes off */
.gift-coins { position: absolute; left: 0; top: 0; transform-style: preserve-3d; }
.gift-coin {
  position: absolute;
  transform-style: preserve-3d;
  left: -18px;
  top: -18px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 32%, #FFF6D0 0%, #F7D772 30%, #E0A82E 62%, #A8741A 100%);
  box-shadow: inset 0 0 0 3px #C99325, inset 0 0 0 5px #F6D778, inset 0 0 0 7px rgb(168 116 26 / .5);
  backface-visibility: visible;
  transform: translateY(70px) var(--t);
  opacity: 0;
  transition: transform 700ms cubic-bezier(.2, 1.3, .4, 1), opacity 300ms ease;
}
.is-open .gift-coin { transform: var(--t); opacity: 1; }
/* The coin's edge: a darker disc just under the face gives it thickness */
.gift-coin::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #7A4E12;
  transform: translateZ(-3px);
}

/* Lid sits on the box, and lifts away when opened */
.gift-lid {
  transform: translateY(var(--lid-y));
  transition: transform 900ms cubic-bezier(.3, 1.4, .5, 1), opacity 500ms ease 500ms;
}
.is-open .gift-lid {
  transform: translateY(calc(var(--lid-y) - 230px)) translateX(120px) rotateZ(28deg) rotateX(-20deg);
  opacity: 0;
}

/* Bow */
.gift-bow { position: absolute; left: 0; top: 0; }
.gift-bow-plane { position: absolute; left: 0; top: 0; }
.loop {
  position: absolute;
  width: 70px;
  height: 52px;
  top: -52px;
  border: 13px solid var(--rib);
  border-radius: 50% 50% 46% 46% / 62% 62% 38% 38%;
  box-shadow: inset 0 -4px 0 rgb(0 0 0 / .14), 0 2px 0 rgb(0 0 0 / .08);
  backface-visibility: visible;
}
.loop.l { left: -72px; transform: rotateZ(-28deg); transform-origin: 100% 100%; }
.loop.r { left: 2px; transform: rotateZ(28deg); transform-origin: 0% 100%; }
.tail {
  position: absolute;
  top: -6px;
  width: 14px;
  height: 46px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--rib) 70%, #000), var(--rib), color-mix(in srgb, var(--rib) 60%, #fff));
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%);
}
.tail.l { left: -18px; transform: rotateZ(32deg) rotateX(70deg); transform-origin: 50% 0; }
.tail.r { left: 4px; transform: rotateZ(-32deg) rotateX(70deg); transform-origin: 50% 0; }
.knot {
  position: absolute;
  left: -13px;
  top: -24px;
  width: 26px;
  height: 24px;
  border-radius: 45%;
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--rib) 40%, #fff), var(--rib) 55%, color-mix(in srgb, var(--rib) 65%, #000));
}

/* Gift tag */
.gift-tag-wrap { position: absolute; left: 0; top: 0; }
.gift-tag {
  backface-visibility: hidden;
  position: relative;
  transform: rotateZ(9deg);
  transform-origin: 50% 0;
  min-width: 92px;
  max-width: 150px;
  padding: 10px 14px 9px 22px;
  background: #FBF6EC;
  color: #3B2414;
  border-radius: 4px 14px 14px 4px;
  clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 50%);
  box-shadow: 0 3px 6px rgb(0 0 0 / .25);
  font-family: Georgia, 'Times New Roman', serif;
  font-style: italic;
  line-height: 1.1;
  animation: tag-sway 4s ease-in-out infinite;
}
.gift-tag::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 50%;
  width: 6px;
  height: 6px;
  margin-top: -3px;
  border-radius: 50%;
  background: #8C6440;
}
.gift-tag-to { display: block; font-size: 10px; letter-spacing: .08em; text-transform: uppercase; font-style: normal; color: #A3121F; }
.gift-tag-name { display: block; font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Shadow and the light rays behind the present once open */
.gift-shadow {
  position: absolute;
  left: 50%;
  top: calc(56% + 150px);
  width: 300px;
  height: 46px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(0 0 0 / .35), transparent);
  transition: transform 700ms ease;
}
.gift-rays {
  position: absolute;
  left: 50%;
  top: 46%;
  width: 640px;
  height: 640px;
  margin: -320px 0 0 -320px;
  border-radius: 50%;
  background:
    radial-gradient(circle, rgb(255 236 170 / .75) 0%, rgb(255 214 120 / .25) 30%, transparent 62%),
    repeating-conic-gradient(from 0deg, rgb(255 232 160 / .22) 0deg 7deg, transparent 7deg 20deg);
  mask-image: radial-gradient(circle, #000 25%, transparent 68%);
  opacity: 0;
  transform: scale(.4) rotate(0deg);
  transition: opacity 600ms ease 250ms, transform 1200ms ease 250ms;
  pointer-events: none;
}
.is-open .gift-rays {
  opacity: 1;
  transform: scale(1) rotate(25deg);
  animation: rays-turn 40s linear infinite 1.5s;
}

.hop { animation: hop 520ms cubic-bezier(.3, 1.6, .5, 1); }
.shake { animation: shake 900ms ease-in-out; }

@keyframes hop {
  0% { transform: translateY(0) scale(1, 1); }
  25% { transform: translateY(6px) scale(1.06, .92); }
  55% { transform: translateY(-34px) scale(.97, 1.04); }
  100% { transform: translateY(0) scale(1, 1); }
}
@keyframes shake {
  0%, 100% { transform: rotateZ(0); }
  15% { transform: rotateZ(-6deg) translateY(-4px); }
  30% { transform: rotateZ(5deg); }
  45% { transform: rotateZ(-5deg) translateY(-6px); }
  60% { transform: rotateZ(4deg); }
  75% { transform: rotateZ(-3deg) translateY(-3px); }
}
@keyframes tag-sway {
  0%, 100% { transform: rotateZ(9deg); }
  50% { transform: rotateZ(3deg); }
}
@keyframes rays-turn {
  from { transform: scale(1) rotate(25deg); }
  to { transform: scale(1) rotate(385deg); }
}

@media (prefers-reduced-motion: reduce) {
  .hop, .shake, .gift-tag, .is-open .gift-rays { animation: none; }
  .gift-lid, .gift-scale, .gift-rays, .gift-coin { transition: none; }
}
</style>
