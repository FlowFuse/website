<script setup lang="ts">
// Falling snow behind the card, plus a gold-and-red sparkle burst the page fires
// when the present opens (`burst(x, y)` in canvas-relative pixels). Pauses when
// off screen and stays still for visitors who prefer reduced motion.
const props = withDefaults(defineProps<{ density?: number }>(), { density: 110 })

const canvas = ref<HTMLCanvasElement>()
type Flake = { x: number, y: number, r: number, vy: number, sway: number, phase: number, o: number }
type Spark = { x: number, y: number, vx: number, vy: number, life: number, max: number, c: string, r: number, star: boolean }

let flakes: Flake[] = []
let sparks: Spark[] = []
let raf = 0
let w = 0, h = 0, dpr = 1
let visible = true
let reduced = false
let io: IntersectionObserver | undefined
let ro: ResizeObserver | undefined

const SPARK_COLORS = ['#E8C46A', '#F7E3A1', '#FFFFFF', '#D7263D', '#2F7D4A', '#F4EBDC']

function resize () {
  const el = canvas.value
  if (!el) return
  dpr = Math.min(2, window.devicePixelRatio || 1)
  w = el.clientWidth
  h = el.clientHeight
  el.width = Math.round(w * dpr)
  el.height = Math.round(h * dpr)
  const n = Math.round(props.density * Math.min(1.6, (w * h) / (1200 * 700)))
  flakes = props.density > 0 ? Array.from({ length: Math.max(30, n) }, () => newFlake(true)) : []
  if (reduced) draw()
}

function newFlake (anywhere = false): Flake {
  const r = Math.random() * 2.4 + 0.8
  return { x: Math.random() * w, y: anywhere ? Math.random() * h : -10, r, vy: 0.25 + r * 0.22, sway: Math.random() * 0.6 + 0.2, phase: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.55 }
}

function drawStar (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const rr = i % 2 ? r * 0.35 : r
    const t = (i * Math.PI) / 4
    ctx.lineTo(x + rr * Math.cos(t), y + rr * Math.sin(t))
  }
  ctx.closePath()
  ctx.fill()
}

function draw () {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)
  for (const f of flakes) {
    ctx.globalAlpha = f.o
    ctx.fillStyle = '#FFFFFF'
    ctx.beginPath()
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
    ctx.fill()
  }
  for (const s of sparks) {
    ctx.globalAlpha = Math.max(0, 1 - s.life / s.max)
    ctx.fillStyle = s.c
    if (s.star) drawStar(ctx, s.x, s.y, s.r * 1.8)
    else { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill() }
  }
  ctx.globalAlpha = 1
}

function step () {
  if (visible && !(reduced && !sparks.length)) {
    for (const f of flakes) {
      f.phase += 0.01
      f.y += f.vy
      f.x += Math.sin(f.phase) * f.sway * 0.5
      if (f.y > h + 5) Object.assign(f, newFlake(), { y: -5 })
    }
    for (const s of sparks) {
      s.life++
      s.vy += 0.12
      s.vx *= 0.985
      s.x += s.vx
      s.y += s.vy
    }
    sparks = sparks.filter(s => s.life < s.max)
    draw()
  }
  raf = requestAnimationFrame(step)
}

function burst (x: number, y: number) {
  if (reduced) return
  for (let i = 0; i < 140; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3
    const v = 4 + Math.random() * 8
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 70 + Math.random() * 60, c: SPARK_COLORS[i % SPARK_COLORS.length]!, r: 1.5 + Math.random() * 2.5, star: Math.random() < 0.35 })
  }
}

defineExpose({ burst })

onMounted(() => {
  reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  resize()
  ro = new ResizeObserver(resize)
  if (canvas.value) ro.observe(canvas.value)
  io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting })
  if (canvas.value) io.observe(canvas.value)
  raf = requestAnimationFrame(step)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  ro?.disconnect()
  io?.disconnect()
})
</script>

<template>
  <canvas ref="canvas" class="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />
</template>
