<script setup lang="ts">
// The email gate in front of the Gift of the Fix PDF. It asks for a work email (name and
// company carry over from the gift tag), sends the lead to HubSpot when GIFT_FORM_ID is
// set, then tells the page to hand over the PDF. A failed submission never costs the
// visitor their PDF. The email never goes into the URL or browser storage.
import {
  GIFT_FORM_ID, HUBSPOT_PORTAL_ID, TIMELINES, giftSummary,
  type GiftInput, type GiftResult, type Timeline,
} from '../../lib/gift-of-the-fix'

const props = defineProps<{
  input: GiftInput
  result: GiftResult
  shareUrl: () => string
}>()

const emit = defineEmits<{ unlocked: [details: { name: string, company: string }] }>()

const dialog = ref<HTMLDialogElement>()
const email = ref('')
const name = ref('')
const company = ref('')
const timeline = ref<Timeline | undefined>()
const sending = ref(false)

// window.capture is injected by the site's analytics script, absent outside production.
function capture (eventName: string, payload?: Record<string, unknown>) {
  if (typeof (window as any).capture === 'function') (window as any).capture(eventName, payload)
}

function open () {
  name.value = props.input.name ?? ''
  company.value = props.input.company ?? ''
  dialog.value?.showModal()
  capture('gift-gate-open', { industry: props.input.industry, useCase: props.input.useCase })
}
defineExpose({ open })

async function sendLead () {
  if (!GIFT_FORM_ID) return
  const hutk = document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/)?.[1]
  const fields = [
    { name: 'email', value: email.value.trim() },
    { name: 'calculator_report', value: 'gift-of-the-fix' },
    { name: 'calculator_report_url', value: props.shareUrl() },
    { name: 'calculator_report_summary', value: giftSummary(props.input, props.result, timeline.value) },
  ]
  if (name.value.trim()) fields.push({ name: 'firstname', value: name.value.trim() })
  if (company.value.trim()) fields.push({ name: 'company', value: company.value.trim() })
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 6000)
  try {
    await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${GIFT_FORM_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      body: JSON.stringify({
        fields,
        context: { pageUri: location.origin + location.pathname, pageName: document.title, ...(hutk ? { hutk } : {}) },
      }),
    })
  } finally { clearTimeout(timer) }
}

async function submit () {
  sending.value = true
  try {
    await sendLead()
  } catch {
    // A failed lead submission should not cost the visitor their PDF.
  }
  capture('gift-gate-submitted', { industry: props.input.industry, useCase: props.input.useCase, timeline: timeline.value })
  emit('unlocked', { name: name.value.trim(), company: company.value.trim() })
  sending.value = false
  dialog.value?.close()
}
</script>

<template>
  <dialog ref="dialog" class="gate" aria-labelledby="gift-gate-title">
    <form class="gate-card" @submit.prevent="submit">
      <button type="button" class="gate-close" aria-label="Close" @click="dialog?.close()">
        <UIcon name="i-lucide-x" class="size-5" />
      </button>

      <p class="gate-eyebrow">Your PDF</p>
      <h3 id="gift-gate-title" class="gate-title">Take your present home as a PDF.</h3>
      <p class="gate-lede">Your numbers, what’s in the box and how we worked it out, ready to take to your next budget meeting.</p>

      <label class="block mt-5">
        <span class="gate-label">Work email</span>
        <input v-model="email" type="email" required autocomplete="email" placeholder="you@company.com" class="gate-input">
      </label>
      <div class="grid sm:grid-cols-2 gap-3 mt-3">
        <label class="block">
          <span class="gate-label">Your name</span>
          <input v-model="name" type="text" maxlength="60" autocomplete="name" placeholder="Optional" class="gate-input">
        </label>
        <label class="block">
          <span class="gate-label">Company</span>
          <input v-model="company" type="text" maxlength="60" autocomplete="organization" placeholder="Optional" class="gate-input">
        </label>
      </div>

      <fieldset class="mt-5 border-0 p-0 m-0">
        <legend class="gate-label p-0 mb-2">When would you like the fix in place? <span class="font-normal text-[#8A7764]">Optional</span></legend>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="t in TIMELINES" :key="t.value" type="button"
            class="gate-chip" :class="{ on: timeline === t.value }"
            :aria-pressed="timeline === t.value"
            @click="timeline = timeline === t.value ? undefined : t.value"
          >{{ t.label }}</button>
        </div>
      </fieldset>

      <p class="mt-5 mb-0 text-xs text-[#8A7764]">
        A FlowFuse engineer may get in touch about your present. See our
        <a href="/privacy-policy/" class="underline text-[#1F4D33]">privacy policy</a>.
      </p>

      <button type="submit" class="gate-submit" :disabled="sending">
        <UIcon name="i-lucide-gift" class="size-5" /> {{ sending ? 'Wrapping your PDF…' : 'Send me my PDF' }}
      </button>
    </form>
  </dialog>
</template>

<style scoped>
.gate {
  margin: auto;
  width: calc(100% - 2rem);
  max-width: 34rem;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
}
.gate::backdrop { background: rgb(14 42 28 / .72); backdrop-filter: blur(2px); }
.gate[open] { animation: gate-in 420ms cubic-bezier(.2, 1.3, .4, 1); }

.gate-card {
  position: relative;
  background: #FBF6EC;
  border-radius: 12px;
  padding: 32px 24px 26px;
  outline: 2px solid #C9A13B;
  outline-offset: -10px;
  color: #2A1A10;
}
@media (min-width: 640px) { .gate-card { padding: 40px 40px 32px; } }
.gate-close { position: absolute; right: 18px; top: 18px; color: #8A7764; cursor: pointer; }
.gate-close:hover { color: #2A1A10; }
.gate-eyebrow { color: #A3121F; letter-spacing: .18em; text-transform: uppercase; font-size: 12px; font-weight: 700; }
.gate-title { font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-weight: 700; font-size: 1.7rem; line-height: 1.15; margin-top: 4px; color: #2A1A10; }
.gate-lede { color: #6B5A4A; margin-top: 8px; font-size: .95rem; }
.gate-label { display: block; font-size: .875rem; font-weight: 600; color: #2A1A10; margin-bottom: 4px; }
.gate-input {
  width: 100%;
  border: 1.5px solid #E0D3B8;
  border-radius: 6px;
  background: #fff;
  color: #2A1A10;
  padding: 9px 12px;
}
.gate-input:focus { outline: 2px solid #C9A13B; border-color: #C9A13B; }
.gate-chip {
  border: 1.5px solid #E0D3B8;
  background: #fff;
  color: #2A1A10;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: .875rem;
  cursor: pointer;
}
.gate-chip.on { background: #1F4D33; border-color: #1F4D33; color: #fff; }
.gate-submit {
  margin-top: 20px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 20px;
  border-radius: 999px;
  background: #A3121F;
  color: #fff;
  font-weight: 600;
  box-shadow: 0 4px 0 #6E0B14;
  cursor: pointer;
}
.gate-submit:hover:not(:disabled) { background: #B8141F; }
.gate-submit:disabled { opacity: .6; cursor: wait; }

@keyframes gate-in {
  from { opacity: 0; transform: translateY(24px) scale(.96); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .gate[open] { animation: none; } }
</style>
