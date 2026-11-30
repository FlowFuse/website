<script setup lang="ts">
// "Add as preferred source" button. Links to Google's source preferences page for
// flowfuse.com, where the reader ticks the box to see more of our articles in their
// Top Stories. Used in the blog byline and the site footer.
//
// Two looks: `pill` (desktop byline, footer) and `bar` (the byline on small
// screens, where a lone pill looks stranded: a soft full-width strip that says what
// the reader gets, with the whole strip as the tap target).
//
// Getting noticed without nagging: the first time the button scrolls into view, a
// soft ring pulses out, a glint sweeps across it and a small star twinkles, twice,
// then it sits still (hover replays it). It starts on view rather than on load, so
// a footer button plays when the reader reaches it. It never loops: a constant
// animation reads as an ad and readers learn to ignore it. Reduced motion gets none.
//
// After a click, a short hint says what to do on Google's page (tick flowfuse.com),
// because the reader lands on a list of checkboxes, not a confirmation.
const props = withDefaults(defineProps<{
    // Where on the page the button sits, sent to PostHog (e.g. `byline`, `footer`).
    position: string
    variant?: 'pill' | 'bar'
    // Which way the tooltip and hint open: `up` where the button sits at the bottom
    // of the page (the footer); `side` opens the tooltip to the right on wide screens
    // (the byline), falling back to below on narrower ones.
    tooltip?: 'down' | 'up' | 'side'
    // Off for placements that should stay quiet (the footer): no pulse, glint or
    // star, and neutral colours that match the links around it.
    highlight?: boolean
    // The explanatory tooltip on hover. Off in the footer, where it would say
    // "Like what you're reading?" on pages with nothing to read.
    hoverTip?: boolean
}>(), { variant: 'pill', tooltip: 'down', highlight: true, hoverTip: true })

const capture = useCapture()
const el = ref<HTMLElement | null>(null)
const shining = ref(false)
const showHint = ref(false)
let hintTimer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
    if (!props.highlight) return
    if (!el.value || typeof IntersectionObserver === 'undefined') {
        shining.value = true
        return
    }
    const observer = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
            shining.value = true
            observer.disconnect()
        }
    }, { threshold: 1 })
    observer.observe(el.value)
    onBeforeUnmount(() => observer.disconnect())
})

onBeforeUnmount(() => clearTimeout(hintTimer))

function onClick () {
    capture('preferred-source-click', { position: props.position, variant: props.variant })
    showHint.value = true
    clearTimeout(hintTimer)
    hintTimer = setTimeout(() => { showHint.value = false }, 9000)
}
</script>

<template>
  <span class="ps" :class="[`ps--${variant}`, { 'is-shining': shining, 'ps--up': tooltip === 'up', 'ps--side': tooltip === 'side', 'ps--quiet': !highlight }]">
    <a
        ref="el"
        class="ps__btn"
        href="https://www.google.com/preferences/source?q=flowfuse.com"
        target="_blank"
        rel="noopener"
        :aria-describedby="showHint ? `ps-hint-${position}-${variant}` : (hoverTip ? `ps-tip-${position}-${variant}` : undefined)"
        @click="onClick"
    >
      <span v-if="variant === 'bar'" class="ps__lead">See more FlowFuse in Google</span>
      <span class="ps__pill">
        <svg class="ps__g" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
        <span v-if="variant === 'bar'">Add</span>
        <span v-else>Add FlowFuse as a preferred source</span>
        <svg v-if="highlight" class="ps__star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0c.6 5.4 3 9.6 12 12-9 2.4-11.4 6.6-12 12-.6-5.4-3-9.6-12-12 9-2.4 11.4-6.6 12-12z" />
        </svg>
      </span>
    </a>
    <!-- On hover or keyboard focus: what "preferred source" means. Hidden once the
         post-click hint is showing, so the two never stack. -->
    <span v-if="hoverTip && !showHint" :id="`ps-tip-${position}-${variant}`" class="ps__tip" role="tooltip">
      Like what you're reading? Add FlowFuse as a preferred source and Google will show you more of our articles.
    </span>
    <Transition name="ps-hint">
      <span v-if="showHint" :id="`ps-hint-${position}-${variant}`" class="ps__hint" role="status">
        In the Google tab, tick <strong>flowfuse.com</strong> to make us a preferred source. That's it.
      </span>
    </Transition>
  </span>
</template>

<style scoped>
.ps {
    position: relative;
    z-index: 30; /* keeps the tooltip above the hero image that follows the byline */
    display: inline-block;
}

.ps__btn {
    display: inline-flex;
    text-decoration: none;
    color: inherit;
    -webkit-tap-highlight-color: transparent;
}

.ps__btn:hover,
.ps__btn:focus {
    text-decoration: none;
}

.ps__btn:focus-visible {
    outline: 2px solid #4f46e5;
    outline-offset: 3px;
    border-radius: 9999px;
}

/* The pill itself, shared by both looks. */
.ps__pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    height: 2rem;
    padding: 0 0.85rem 0 0.7rem;
    border: 1px solid #a5b4fc; /* indigo-300 */
    border-radius: 9999px;
    background: linear-gradient(180deg, #fff 0%, #eef2ff 100%); /* white to indigo-50 */
    color: #312e81; /* indigo-900 */
    font-size: 0.8125rem;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    overflow: hidden;
    box-shadow: 0 1px 2px rgb(49 46 129 / 0.1), 0 0 0 0 rgb(99 102 241 / 0);
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
}

.ps__btn:hover .ps__pill,
.ps__btn:focus-visible .ps__pill {
    border-color: #6366f1; /* indigo-500 */
    box-shadow: 0 3px 10px rgb(79 70 229 / 0.22);
    transform: translateY(-1px);
}

.ps__btn:active .ps__pill {
    transform: translateY(0) scale(0.98);
}

.ps__g {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
}

/* Bar look: the byline on small screens. The whole strip is the link. */
.ps--bar {
    display: block;
    width: 100%;
}

.ps--bar .ps__btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    width: 100%;
    padding: 0.5rem 0.5rem 0.5rem 0.85rem;
    border: 1px solid #e0e7ff; /* indigo-100 */
    border-radius: 0.75rem;
    background: #f5f7ff;
    font-size: 0.875rem;
    color: #374151;
}

.ps--bar .ps__btn:focus-visible {
    border-radius: 0.75rem;
}

.ps__lead {
    font-weight: 500;
}

.ps--bar .ps__pill {
    height: 1.85rem;
    padding: 0 0.75rem 0 0.6rem;
}

/* Quiet look (footer): neutral, like the links around it. */
.ps--quiet .ps__pill {
    border-color: #d1d5db; /* gray-300 */
    background: #fff;
    color: #374151; /* gray-700 */
    font-weight: 500;
    box-shadow: none;
}

.ps--quiet .ps__btn:hover .ps__pill,
.ps--quiet .ps__btn:focus-visible .ps__pill {
    border-color: #9ca3af; /* gray-400 */
    box-shadow: none;
    transform: none;
}

/* Quiet bar (the footer on small screens): white strip, grey border. */
.ps--quiet.ps--bar .ps__btn {
    border-color: #e5e7eb; /* gray-200 */
    background: #fff;
}

/* 1. A soft ring pulses out from the pill. */
.ps.is-shining .ps__pill {
    animation: ps-ring 1.1s ease-out 0.5s 2;
}

/* 2. A glint sweeps across it. */
.ps__pill::after {
    content: '';
    position: absolute;
    inset: 0;
    width: 60%;
    background: linear-gradient(105deg, transparent 20%, rgb(165 180 252 / 0.6) 50%, transparent 80%);
    transform: translateX(-160%);
    pointer-events: none;
}

.ps.is-shining .ps__pill::after {
    animation: ps-shine 1.1s ease-in-out 0.6s 2;
}

.ps.is-shining .ps__btn:hover .ps__pill::after {
    animation: ps-shine 0.9s ease-in-out;
}

/* 3. The star twinkles in step. */
.ps__star {
    width: 0.65rem;
    height: 0.65rem;
    flex-shrink: 0;
    fill: #f59e0b; /* amber-500 */
    opacity: 0.45;
}

.ps.is-shining .ps__star {
    animation: ps-twinkle 1.1s ease-in-out 1s 2;
}

.ps.is-shining .ps__btn:hover .ps__star {
    animation: ps-twinkle 0.9s ease-in-out 0.2s;
}

/* Hover / focus tooltip. Only on devices that can hover, so a tap on mobile goes
   straight to Google instead of showing a tooltip first. */
.ps__tip {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    z-index: 20;
    width: max-content;
    max-width: 23rem;
    padding: 0.55rem 0.75rem;
    border-radius: 0.5rem;
    background: #1e1b4b; /* indigo-950 */
    color: #fff;
    font-size: 0.8125rem;
    font-weight: 400;
    line-height: 1.4;
    box-shadow: 0 6px 20px rgb(30 27 75 / 0.25);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-4px);
    transition: opacity 0.15s, transform 0.15s, visibility 0.15s;
    pointer-events: none;
}

.ps__tip::before {
    content: '';
    position: absolute;
    top: -5px;
    left: 1.25rem;
    width: 10px;
    height: 10px;
    background: inherit;
    transform: rotate(45deg);
}

@media (hover: hover) {
    .ps:hover .ps__tip {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
        transition-delay: 0.25s; /* a brief pause, so passing the mouse over it doesn't flash it */
    }
}

.ps__btn:focus-visible + .ps__tip {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

/* On wide screens the byline has empty space to the right of the pill: open the
   tooltip there, beside the button, so it doesn't cover the breadcrumb or sidebar. */
@media (min-width: 1024px) {
    .ps--side .ps__tip,
    .ps--side .ps__hint {
        top: 50%;
        left: calc(100% + 0.75rem);
        max-width: 17rem;
        transform: translate(-4px, -50%);
    }
    .ps--side .ps__tip::before,
    .ps--side .ps__hint::before {
        top: 50%;
        left: -5px;
        margin-top: -5px;
    }
    @media (hover: hover) {
        .ps--side:hover .ps__tip { transform: translate(0, -50%); }
    }
    .ps--side .ps__btn:focus-visible + .ps__tip { transform: translate(0, -50%); }
    .ps--side .ps__hint { transform: translateY(-50%); }
    .ps--side .ps-hint-enter-from,
    .ps--side .ps-hint-leave-to { transform: translate(-4px, -50%); }
}

/* In the footer the button sits on the bottom row: open the tooltip upwards. */
.ps--up .ps__tip,
.ps--up .ps__hint {
    top: auto;
    bottom: calc(100% + 0.5rem);
}

.ps--up .ps__tip::before,
.ps--up .ps__hint::before {
    top: auto;
    bottom: -5px;
}

/* After a click: what to do on Google's page. */
.ps__hint {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    z-index: 20;
    width: max-content;
    max-width: 18rem;
    padding: 0.5rem 0.75rem;
    border-radius: 0.5rem;
    background: #1e1b4b; /* indigo-950 */
    color: #fff;
    font-size: 0.8125rem;
    line-height: 1.35;
    box-shadow: 0 6px 20px rgb(30 27 75 / 0.25);
}

.ps__hint::before {
    content: '';
    position: absolute;
    top: -5px;
    left: 1.25rem;
    width: 10px;
    height: 10px;
    background: inherit;
    transform: rotate(45deg);
}

.ps--bar .ps__hint,
.ps--bar .ps__tip {
    left: auto;
    right: 0;
}

.ps--bar .ps__hint::before,
.ps--bar .ps__tip::before {
    left: auto;
    right: 1.5rem;
}

.ps-hint-enter-active,
.ps-hint-leave-active {
    transition: opacity 0.2s, transform 0.2s;
}

.ps-hint-enter-from,
.ps-hint-leave-to {
    opacity: 0;
    transform: translateY(-4px);
}

@keyframes ps-ring {
    0% { box-shadow: 0 1px 2px rgb(49 46 129 / 0.1), 0 0 0 0 rgb(99 102 241 / 0.45); }
    100% { box-shadow: 0 1px 2px rgb(49 46 129 / 0.1), 0 0 0 10px rgb(99 102 241 / 0); }
}

@keyframes ps-shine {
    from { transform: translateX(-160%); }
    to { transform: translateX(260%); }
}

@keyframes ps-twinkle {
    0%, 100% { opacity: 0.45; transform: scale(1) rotate(0deg); }
    50% { opacity: 1; transform: scale(1.5) rotate(45deg); }
}

@media (prefers-reduced-motion: reduce) {
    .ps__pill,
    .ps__pill::after,
    .ps__star,
    .ps-hint-enter-active,
    .ps-hint-leave-active {
        animation: none !important;
        transition: none !important;
    }
    .ps__btn:hover .ps__pill { transform: none; }
}
</style>
