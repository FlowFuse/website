<script setup lang="ts">
import site from '../../data/site.json'

// Two HubSpot forms, one after the other. Step 1 (name, company, email) creates the
// contact as soon as it is submitted, so we keep those details even if the visitor
// leaves before step 2. Step 2 (phone, source, message) carries the step 1 email in
// a hidden field, which is how HubSpot attaches its answers to the same contact.
// Step 1 shows an inline message in HubSpot rather than redirecting; step 2
// redirects (set in HubSpot) to the book-a-demo-call meetings page, so people can
// book a call as soon as they finish.
const STEP_1_FORM_ID = 'fad177bd-3c83-4a7b-9735-ed2bb21e1779'
const STEP_2_FORM_ID = '093ddf5a-3776-422c-aa93-5b55aaebb1b6'

const step = ref<1 | 2>(1)
const email = ref('')

function onStep1Submitted(values: Record<string, string>) {
    email.value = values.email ?? ''
    step.value = 2
}

// HubSpot renders its forms with React, so assigning .value alone isn't seen by the
// form's own state: setting it through the native setter and firing input/change is.
function fillHiddenEmail(form: HTMLFormElement) {
    const input = form.querySelector<HTMLInputElement>('input[name="email"]')
    if (!input || !email.value) return
    const view = input.ownerDocument.defaultView ?? window
    const setValue = Object.getOwnPropertyDescriptor(view.HTMLInputElement.prototype, 'value')?.set
    setValue?.call(input, email.value)
    input.dispatchEvent(new view.Event('input', { bubbles: true }))
    input.dispatchEvent(new view.Event('change', { bubbles: true }))
}

const otherChannels = [
    {
        title: 'Want to talk it through live?',
        description: 'Book a session and we\'ll go through your setup together.',
        buttonText: 'Book a session',
        buttonLink: site.meetings.salesRoundRobin,
        icon: 'calendar',
    },
    {
        title: 'Need technical help instead?',
        description: 'Visit our Help Center for docs, guides and access to our support team.',
        buttonText: 'Help center',
        buttonLink: '/support',
        icon: 'life-buoy',
    },
]

useSeoMeta({
    title: 'Tell us about your setup',
    description: 'Whether you\'re connecting systems, automating workflows, or scaling industrial data, we\'ll help you figure out the right approach for your production setup.',
})
</script>

<template>
  <MqlContactPage
    title="Tell us about your setup"
    description="Whether you're connecting systems, automating workflows, or scaling industrial data, we'll help you figure out the right approach for your production setup."
    :other-channels="otherChannels"
  >
    <div class="border border-indigo-200 rounded-xl p-6 bg-white shadow-sm overflow-hidden">
      <HubSpotForm
        v-if="step === 1"
        :form-id="STEP_1_FORM_ID"
        form-name="contact-us-step-1"
        @submitted="onStep1Submitted"
      />
      <!-- cta-contact-us and reference="contact-us" stay on the final step, so in PostHog
           they still count completed Contact Us forms, as before the form was split. -->
      <HubSpotForm
        v-else
        :form-id="STEP_2_FORM_ID"
        cta="cta-contact-us"
        reference="contact-us"
        form-name="contact-us-step-2"
        @ready="fillHiddenEmail"
      />
    </div>
  </MqlContactPage>
</template>
