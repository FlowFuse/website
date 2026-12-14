<script setup lang="ts">
// The link a visitor posts on LinkedIn, Facebook or X from the Gift of the Fix
// (lib/gift-share.ts builds it). It shows the same page as /gift-of-the-fix/, already
// wrapped for this industry and use case, and gives the post a preview card of this
// present. The visitor's numbers ride in the query string; the path is the part that is
// prerendered (one page per industry and use case, listed in nuxt.config.ts), because
// preview images are made at build time.
//
// These pages are noindex (routeRules) and point their canonical at /gift-of-the-fix/,
// so search engines see one page, not thirty.
import GiftOfTheFix from '../../gift-of-the-fix.vue'
import { industryOf, useCaseOf } from '../../../lib/gift-of-the-fix'

const route = useRoute()
const ind = industryOf(String(route.params.industry))
const uc = useCaseOf(String(route.params.useCase))
if (!ind || !uc) throw createError({ statusCode: 404, statusMessage: 'Present not found' })

const title = `The Gift of the Fix: ${uc.label} for ${ind.label}`
useSeoMeta({
  title,
  ogTitle: title,
  description: `See what ${uc.label} is worth to a ${ind.label} team each year, then wrap a present with your own numbers.`,
  ogUrl: `https://flowfuse.com/gift/${ind.key}/${uc.key}/`,
  twitterSite: '@FlowFuseinc',
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: 'https://flowfuse.com/gift-of-the-fix/' }] })
defineOgImage('GiftShare', { industry: ind.label, solution: uc.label, base: ind.wrap.base, ribbon: uc.ribbon })
</script>

<template>
  <GiftOfTheFix />
</template>
