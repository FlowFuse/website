<script setup lang="ts">
const props = withDefaults(defineProps<{
    position: string
    variant?: 'pill' | 'bar'
    tooltip?: 'down' | 'up' | 'side'
    highlight?: boolean
    hoverTip?: boolean
}>(), { variant: 'pill', tooltip: 'down', highlight: true, hoverTip: true })

const capture = useCapture()
const el = ref<HTMLElement>()
const shining = ref(false)
const clicked = ref(false)
let observer: IntersectionObserver | undefined
let timer: ReturnType<typeof setTimeout> | undefined

// Shine the first time the button scrolls into view, so a footer copy shines when
// the reader gets there rather than on page load. It plays twice and never loops.
onMounted(() => {
    if (!props.highlight || !el.value) return
    observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) {
            shining.value = true
            observer?.disconnect()
        }
    }, { threshold: 1 })
    observer.observe(el.value)
})

onBeforeUnmount(() => {
    observer?.disconnect()
    clearTimeout(timer)
})

function onClick () {
    capture('preferred-source-click', { position: props.position, variant: props.variant })
    // Google's page is a list of checkboxes, so for a few seconds say which one to tick.
    clicked.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { clicked.value = false }, 9000)
}

const popoverClass = computed(() => [
    { down: 'top-full mt-2', up: 'bottom-full mb-2', side: 'top-full mt-2 lg:top-1/2 lg:mt-0 lg:left-full lg:ml-3 lg:-translate-y-1/2' }[props.tooltip],
    props.variant === 'bar' ? 'right-0' : 'left-0',
])
</script>

<template>
  <span class="group relative z-30" :class="variant === 'bar' ? 'block' : 'inline-block'">
    <a
        ref="el"
        href="https://www.google.com/preferences/source?q=flowfuse.com"
        target="_blank"
        rel="noopener"
        class="flex items-center no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        :class="variant === 'bar'
          ? ['w-full justify-between gap-3 rounded-xl border py-2 pr-2 pl-3.5 text-sm font-medium text-gray-700', highlight ? 'border-indigo-100 bg-indigo-50/60' : 'border-gray-200 bg-white']
          : 'rounded-full'"
        :aria-describedby="clicked ? `ps-hint-${position}-${variant}` : (hoverTip ? `ps-tip-${position}-${variant}` : undefined)"
        @click="onClick"
    >
      <span v-if="variant === 'bar'">See more FlowFuse in Google</span>
      <span
          class="ps-pill relative inline-flex h-8 shrink-0 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border pr-3.5 pl-2.5 text-[13px] transition"
          :class="[
            highlight
              ? 'border-indigo-300 bg-linear-to-b from-white to-indigo-50 font-semibold text-indigo-900 shadow-sm group-hover:-translate-y-px group-hover:border-indigo-500 group-hover:shadow-md'
              : 'border-gray-300 bg-white font-medium text-gray-700 group-hover:border-gray-400',
            { 'is-shining': shining },
          ]"
      >
        <IconsGoogleIcon class="h-4 w-4 shrink-0" />
        {{ variant === 'bar' ? 'Add' : 'Add FlowFuse as a preferred source' }}
        <UIcon v-if="highlight" name="i-lucide-sparkle" class="ps-star h-3 w-3 shrink-0 text-amber-500 opacity-50" />
      </span>
    </a>
    <span
        v-if="hoverTip && !clicked"
        :id="`ps-tip-${position}-${variant}`"
        role="tooltip"
        class="pointer-events-none absolute w-max max-w-72 rounded-lg bg-indigo-950 px-3 py-2 text-[13px] leading-snug text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-hover:delay-200 group-focus-within:opacity-100"
        :class="popoverClass"
    >
      Like what you're reading? Add FlowFuse as a preferred source and Google will show you more of our articles.
    </span>
    <span
        v-if="clicked"
        :id="`ps-hint-${position}-${variant}`"
        role="status"
        class="absolute w-max max-w-72 rounded-lg bg-indigo-950 px-3 py-2 text-[13px] leading-snug text-white shadow-lg"
        :class="popoverClass"
    >
      In the Google tab, tick <strong>flowfuse.com</strong> to make us a preferred source.
    </span>
  </span>
</template>

<style scoped>
.ps-pill::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 60%;
  background: linear-gradient(105deg, transparent 20%, rgb(165 180 252 / 0.6) 50%, transparent 80%);
  transform: translateX(-160%);
  pointer-events: none;
}
.ps-pill.is-shining { animation: ps-ring 1.1s ease-out 0.5s 2; }
.ps-pill.is-shining::after { animation: ps-shine 1.1s ease-in-out 0.6s 2; }
.ps-pill.is-shining .ps-star { animation: ps-twinkle 1.1s ease-in-out 1s 2; }
a:hover > .ps-pill.is-shining::after { animation: ps-shine 0.9s ease-in-out; }
a:hover > .ps-pill.is-shining .ps-star { animation: ps-twinkle 0.9s ease-in-out 0.2s; }

@keyframes ps-ring {
  from { box-shadow: 0 0 0 0 rgb(99 102 241 / 0.45); }
  to { box-shadow: 0 0 0 10px rgb(99 102 241 / 0); }
}
@keyframes ps-shine {
  from { transform: translateX(-160%); }
  to { transform: translateX(260%); }
}
@keyframes ps-twinkle {
  50% { opacity: 1; transform: scale(1.5) rotate(45deg); }
}

@media (prefers-reduced-motion: reduce) {
  .ps-pill, .ps-pill::after, .ps-star { animation: none !important; }
}
</style>
