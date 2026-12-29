<script setup lang="ts">
import { faqAnswerText } from '../../lib/faq-answer.mjs'
import type { ConnectorPageContent } from '../../types/connector-page'

// The "better together" connector pages under /integrations/, starting with
// /integrations/tulip-connector/. Same building blocks as /use-cases/mes/ (gradient bands,
// comparison table, framed capability rows, Faq, IndustryPageCta).
//
// The argument is FlowFuse's Better Together message: the plant doesn't need fewer systems, it
// needs the one it already runs and the rest to work together. Nothing is torn out, and the gap
// is always data or work the vendor's product was never meant to own. Every section ends in a
// way to book a demo, since these pages exist to convert campaign traffic.
//
// The page owns its SEO and structured data, so each page file is just its copy.

const props = defineProps<{ page: ConnectorPageContent }>()
const page = computed(() => props.page)
const stepsAnchor = computed(() => page.value.steps.anchor ?? 'how-it-works')

const BREADCRUMB = computed(() => [
    { label: 'Integrations', to: '/integrations/' },
    { label: page.value.breadcrumb ?? `${page.value.shortName} Connector` },
])

const FRAME_VARIANTS = {
    indigo: { backdrop: 'from-indigo-400 via-indigo-300 to-indigo-100', border: 'border-indigo-300' },
    red: { backdrop: 'from-red-200 via-red-100 to-red-50', border: 'border-red-100' },
}

useSeoMeta({
    title: page.value.metaTitle.replace(/ \| FlowFuse$/, ''),
    description: page.value.metaDescription,
    ogTitle: page.value.metaTitle,
    ogDescription: page.value.metaDescription,
    ogImage: page.value.ogImage,
    ogUrl: `https://flowfuse.com${page.value.path}`,
    twitterSite: '@FlowFuseinc',
})

// Every video on the page, hero first. Dates are their YouTube publish dates.
const videos = [page.value.video, page.value.steps.video].filter(video => video !== undefined)

useSchemaOrg([
    defineWebPage({ '@type': 'FAQPage' }),
    ...page.value.faq.map(item => defineQuestion({ question: item.question, answer: faqAnswerText(item.answer) })),
    ...videos.map(video => defineVideo({
        name: video.title,
        description: video.description,
        thumbnailUrl: `https://flowfuse.com${video.poster}`,
        embedUrl: `https://www.youtube.com/embed/${video.id}`,
        uploadDate: video.uploadDate,
    })),
])
</script>

<template>
  <div class="w-full text-gray-700">
    <section class="connector-gradient w-full px-6 pt-16 md:pt-20 pb-20">
      <div class="max-w-screen-lg mx-auto grid md:grid-cols-[5fr_6fr] gap-12 items-center">
        <div class="max-md:text-center">
          <Breadcrumbs :items="BREADCRUMB" class="mb-6 max-md:justify-center" />
          <p class="m-0 flex items-center gap-3 max-md:justify-center text-sm text-gray-500">
            <img
                v-if="page.logo"
                :src="page.logo.src"
                :alt="page.logo.alt"
                :width="page.logo.width"
                :height="page.logo.height"
                class="w-auto"
                :class="page.logo.class"
            >
            <span v-else class="text-lg font-semibold tracking-tight text-gray-800">{{ page.name }}</span>
            <span aria-hidden="true" class="text-lg text-gray-400">+</span>
            <img src="/images/ff-logo--wordmark--light.svg" alt="FlowFuse" class="h-5 w-auto">
          </p>
          <p class="mt-8 mb-0 text-sm font-semibold uppercase tracking-wide text-indigo-600">{{ page.hero.eyebrow }}</p>
          <h1 class="mt-2 text-4xl md:text-5xl font-medium mb-0">
            {{ page.hero.heading }}
            <span class="text-red-600">{{ page.hero.highlight }}</span>
          </h1>
          <p class="mt-6 mb-0 text-gray-700">{{ page.hero.intro }}</p>
          <div class="mt-8 flex gap-4 items-center max-md:justify-center flex-wrap">
            <CtaBookDemo variant="highlight" position="hero" />
            <a :href="`#${stepsAnchor}`" class="inline-flex items-center gap-1.5 text-indigo-600 hover:underline">
              {{ page.hero.demoLinkLabel }}
              <UIcon name="i-heroicons-arrow-long-down" class="w-5 h-5 shrink-0" />
            </a>
          </div>
        </div>
        <div class="overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-2xl">
          <LiteYoutube
              :videoid="page.video.id"
              :title="page.video.title"
              :poster="page.video.poster"
              class="!rounded-none"
          />
        </div>
      </div>
    </section>

    <section class="w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          {{ page.together.heading }}
          <span class="text-indigo-600">{{ page.together.highlight }}</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">{{ page.together.intro }}</p>
        <ul class="md:hidden mt-10 mb-0 px-6 py-8 list-none flex flex-col gap-10 rounded-lg border border-gray-200 bg-white">
          <li v-for="row in page.together.rows" :key="row.area" class="m-0">
            <h3 class="m-0 text-xl font-normal text-gray-800">{{ row.area }}</h3>
            <p class="mt-3 mb-0 text-sm text-gray-500">{{ page.shortName }} on its own</p>
            <p class="mt-1 mb-0 font-light text-gray-600">{{ row.alone }}</p>
            <p class="mt-4 mb-0 text-sm text-indigo-600">{{ page.shortName }} with FlowFuse</p>
            <p class="mt-1 mb-0 text-gray-800">
              <InlineMarkdown :text="row.together" position="comparison-table" />
            </p>
          </li>
        </ul>
        <div class="max-md:hidden mt-10 overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table class="w-full min-w-[680px] table-fixed text-left">
            <thead>
              <tr>
                <th scope="col" class="w-[18%] px-5 py-4 bg-indigo-50 font-medium text-gray-700"><span class="sr-only">Area</span></th>
                <th scope="col" class="w-[37%] px-5 py-4 bg-indigo-50 font-medium text-gray-700">{{ page.shortName }} on its own</th>
                <th scope="col" class="w-[45%] px-5 py-4 bg-indigo-600 font-medium text-white">{{ page.shortName }} with FlowFuse</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in page.together.rows" :key="row.area" class="border-t border-gray-200 align-top">
                <th scope="row" class="px-5 py-4 font-medium text-gray-700">{{ row.area }}</th>
                <td class="px-5 py-4 font-light text-gray-500">{{ row.alone }}</td>
                <td class="px-5 py-4 text-gray-800">
                  <InlineMarkdown :text="row.together" position="comparison-table" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 mb-0 text-sm text-gray-500">{{ page.together.footnote }}</p>
        <div class="mt-10 flex flex-col md:flex-row gap-6 md:items-center justify-between rounded-lg bg-indigo-50 px-6 py-6 max-md:text-center">
          <p class="m-0 text-lg text-gray-700">{{ page.together.cta }}</p>
          <CtaBookDemo variant="primary" position="comparison" class="shrink-0 max-md:mx-auto" />
        </div>
      </div>
    </section>

    <section class="w-full px-6 pb-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          {{ page.connects.heading }} <span class="text-indigo-600">{{ page.connects.highlight }}</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">{{ page.connects.intro }}</p>
        <ul class="mt-10 mb-0 p-0 list-none grid md:grid-cols-3 gap-6">
          <li v-for="group in page.connects.groups" :key="group.title" class="m-0 flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-6">
            <UIcon :name="group.icon" class="w-8 h-8 text-indigo-600" aria-hidden="true" />
            <h3 class="m-0 text-xl font-medium text-gray-700">{{ group.title }}</h3>
            <p class="m-0 text-gray-500">{{ group.description }}</p>
            <ul class="m-0 mt-1 p-0 list-none flex flex-wrap gap-2">
              <li v-for="name in group.items" :key="name" class="m-0 rounded-md bg-indigo-50 px-2.5 py-1 text-sm text-indigo-700">{{ name }}</li>
            </ul>
          </li>
        </ul>
      </div>
    </section>

    <section class="connector-gradient w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          {{ page.applications.heading }} <span class="text-indigo-600">{{ page.applications.highlight }}</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">{{ page.applications.intro }}</p>

        <div class="mt-16 md:max-w-screen-lg mx-auto">
          <div
              v-for="(item, i) in page.applications.items"
              :key="item.title"
              class="flex flex-col md:flex-row gap-8 items-center mb-14 md:mb-20 last:mb-0"
              :class="{ 'md:flex-row-reverse': i % 2 === 1 }"
          >
            <div class="w-full max-w-[500px] md:max-w-none md:w-[50%] max-md:mt-5">
              <!-- Every frame shares one aspect ratio, so drawn panels and screenshots line up. -->
              <div class="relative" :style="{ aspectRatio: item.image ? `${item.image.width} / ${item.image.height}` : '1800 / 957' }">
                <div
                    class="absolute -top-5 w-full h-full rounded-lg bg-gradient-to-tl"
                    :class="[FRAME_VARIANTS[item.variant].backdrop, i % 2 === 0 ? '-left-5' : '-right-5']"
                    aria-hidden="true"
                />
                <div class="absolute inset-0 rounded-lg border-2 overflow-hidden bg-white flex items-center" :class="FRAME_VARIANTS[item.variant].border">
                  <div
                      v-if="item.exchange"
                      class="w-full h-full flex flex-col justify-center gap-4 px-3 sm:px-6"
                      role="img"
                      :aria-label="item.exchange.label"
                  >
                    <div class="grid grid-cols-[1fr_auto_1.25fr_auto_1fr] items-center gap-1.5 sm:gap-2">
                      <div class="rounded-md border border-gray-200 bg-gray-50 p-2 sm:p-3 text-center">
                        <img v-if="item.exchange.left.logo" :src="item.exchange.left.logo.src" alt="" class="h-5 w-auto mx-auto">
                        <UIcon v-else-if="item.exchange.left.icon" :name="item.exchange.left.icon" class="w-7 h-7 text-gray-500" aria-hidden="true" />
                        <p class="m-0 mt-1 text-sm font-medium text-gray-700">{{ item.exchange.left.title }}</p>
                        <p v-if="item.exchange.left.subtitle" class="m-0 text-xs text-gray-500 max-sm:hidden">{{ item.exchange.left.subtitle }}</p>
                      </div>
                      <div class="flex flex-col gap-3 text-indigo-500" aria-hidden="true">
                        <UIcon name="i-heroicons-arrow-long-right" class="w-6 h-6" />
                        <UIcon name="i-heroicons-arrow-long-left" class="w-6 h-6" />
                      </div>
                      <div class="rounded-md border-2 border-indigo-300 bg-indigo-50 p-2 sm:p-3 text-center">
                        <img src="/images/ff-logo--wordmark--light.svg" alt="" class="h-4 w-auto mx-auto">
                        <ul class="m-0 mt-2 p-0 list-none text-xs text-gray-600 leading-5 max-sm:hidden">
                          <li v-for="line in item.exchange.middle" :key="line" class="m-0">{{ line }}</li>
                        </ul>
                      </div>
                      <div class="flex flex-col gap-3 text-indigo-500" aria-hidden="true">
                        <UIcon name="i-heroicons-arrow-long-right" class="w-6 h-6" />
                        <UIcon name="i-heroicons-arrow-long-left" class="w-6 h-6" />
                      </div>
                      <div class="rounded-md border border-gray-200 bg-gray-50 p-2 sm:p-3 text-center">
                        <img v-if="item.exchange.right.logo" :src="item.exchange.right.logo.src" alt="" class="h-5 w-auto mx-auto">
                        <UIcon v-else-if="item.exchange.right.icon" :name="item.exchange.right.icon" class="w-7 h-7 text-gray-500" aria-hidden="true" />
                        <p class="m-0 mt-1 text-sm font-medium text-gray-700">{{ item.exchange.right.title }}</p>
                        <p v-if="item.exchange.right.subtitle" class="m-0 text-xs text-gray-500 max-sm:hidden">{{ item.exchange.right.subtitle }}</p>
                      </div>
                    </div>
                    <p class="m-0 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-gray-500">
                      <span><span class="text-indigo-600">&rarr;</span> {{ item.exchange.forward }}</span>
                      <span><span class="text-indigo-600">&larr;</span> {{ item.exchange.back }}</span>
                    </p>
                  </div>
                  <img
                      v-else-if="item.image"
                      :src="item.image.src"
                      :alt="item.image.alt"
                      :width="item.image.width"
                      :height="item.image.height"
                      loading="lazy"
                      class="block w-full h-auto"
                  >
                </div>
              </div>
            </div>
            <div class="md:w-[50%] flex flex-col gap-3 max-md:text-center">
              <h3 class="m-0 text-3xl font-medium text-gray-700">{{ item.title }}</h3>
              <p class="m-0 text-gray-500">
                <InlineMarkdown :text="item.description" :position="`application-${i + 1}`" />
              </p>
              <NuxtLink :to="item.link.to" class="flex items-center gap-1.5 text-blue-600 hover:underline max-md:justify-center">
                {{ item.link.label }}
                <UIcon name="i-heroicons-arrow-long-right" class="w-6 h-6 shrink-0" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="page.proof" class="w-full px-6 pt-20">
      <div class="max-w-screen-lg mx-auto">
        <p class="m-0 text-sm font-semibold uppercase tracking-wide text-indigo-600">{{ page.proof.eyebrow }}</p>
        <h2 class="mt-2 max-w-4xl">
          {{ page.proof.heading }} <span class="text-indigo-600">{{ page.proof.highlight }}</span>.
        </h2>
        <ul class="mt-10 mb-0 p-0 list-none grid md:grid-cols-2 gap-6">
          <li v-for="quote in page.proof.quotes" :key="quote.text" class="m-0 flex">
            <figure class="m-0 w-full flex flex-col rounded-lg border border-indigo-200 bg-indigo-50/50 p-7">
              <blockquote class="m-0 flex-1 text-xl leading-snug italic font-medium text-gray-700">
                &ldquo;{{ quote.text }}&rdquo;
              </blockquote>
              <figcaption class="mt-6 pt-5 border-t border-indigo-100">
                <p class="m-0 text-sm font-semibold text-gray-700">{{ quote.role }}</p>
                <p class="m-0 text-sm text-gray-500">{{ quote.company }}</p>
                <NuxtLink v-if="quote.link" :to="quote.link.to" class="mt-3 inline-flex items-center gap-1.5 text-sm text-blue-600 hover:underline">
                  {{ quote.link.label }}
                  <UIcon name="i-heroicons-arrow-long-right" class="w-5 h-5 shrink-0" />
                </NuxtLink>
              </figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>

    <section class="w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          {{ page.agents.heading }} <span class="text-indigo-600">{{ page.agents.highlight }}</span>{{ page.agents.tail }}
        </h2>
        <ul class="mt-10 mb-0 p-0 list-none grid md:grid-cols-3 gap-6">
          <li v-for="(item, i) in page.agents.items" :key="item.title" class="m-0 flex flex-col gap-3 rounded-lg border border-indigo-100 bg-indigo-50/50 p-6">
            <UIcon :name="item.icon" class="w-8 h-8 text-indigo-600" aria-hidden="true" />
            <h3 class="m-0 text-xl font-medium text-gray-700">{{ item.title }}</h3>
            <p class="m-0 text-gray-500">
              <InlineMarkdown :text="item.description" :position="`agent-${i + 1}`" />
            </p>
          </li>
        </ul>
        <NuxtLink to="/ai/" class="mt-10 inline-flex items-center gap-1.5 text-blue-600 hover:underline">
          Learn about FlowFuse AI
          <UIcon name="i-heroicons-arrow-long-right" class="w-6 h-6 shrink-0" />
        </NuxtLink>
      </div>
    </section>

    <section :id="stepsAnchor" class="w-full px-6 py-20 bg-gray-50 scroll-mt-20">
      <div class="max-w-screen-lg mx-auto">
        <p class="m-0 text-sm font-semibold uppercase tracking-wide text-indigo-600">{{ page.steps.eyebrow }}</p>
        <h2 class="mt-2 max-w-3xl">
          {{ page.steps.heading }} <span class="text-indigo-600">{{ page.steps.highlight }}</span>.
        </h2>
        <div v-if="page.steps.video" class="mt-10 overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-xl">
          <LiteYoutube
              :videoid="page.steps.video.id"
              :title="page.steps.video.title"
              :poster="page.steps.video.poster"
              class="!rounded-none !max-w-none !h-auto"
          />
        </div>
        <ol class="mt-10 mb-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <li v-for="(step, i) in page.steps.items" :key="step.title" class="m-0 flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-5">
            <span class="text-sm font-semibold text-indigo-600">Step {{ i + 1 }}</span>
            <span class="font-medium text-gray-700">{{ step.title }}</span>
            <span class="text-sm text-gray-500">{{ step.description }}</span>
          </li>
        </ol>
        <p v-if="page.steps.note" class="mt-8 mb-0 text-sm text-gray-500">
          {{ page.steps.note.text }}
          <a :href="page.steps.note.link.href" target="_blank" rel="noopener" class="text-indigo-600 hover:underline">{{ page.steps.note.link.label }}</a>.
        </p>
        <div class="mt-12 flex flex-col md:flex-row gap-6 md:items-center justify-between rounded-lg border border-indigo-100 bg-white px-6 py-6 max-md:text-center">
          <p class="m-0 text-lg text-gray-700">{{ page.steps.cta }}</p>
          <CtaBookDemo variant="primary" position="demo" class="shrink-0 max-md:mx-auto" />
        </div>
      </div>
    </section>

    <section class="w-full px-6 pt-20 pb-10">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="mb-1 text-center md:text-left">{{ page.breadcrumb ? `${page.breadcrumb} and FlowFuse` : `${page.shortName} connector` }} <span class="text-indigo-600">FAQs</span></h2>
        <Faq :faq="page.faq" />
      </div>
    </section>

    <IndustryPageCta
        :heading="page.closing.heading"
        :description="page.closing.description"
    />

    <p v-if="page.trademarks" class="max-w-screen-lg mx-auto px-6 pb-10 m-0 text-xs text-gray-400">{{ page.trademarks }}</p>
  </div>
</template>

<style scoped>
.connector-gradient {
    background: linear-gradient(100deg, var(--color-indigo-50) 0%, white 50%, color-mix(in oklab, var(--color-red-50) 70%, white) 100%);
}
</style>
