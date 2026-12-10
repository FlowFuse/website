<script setup lang="ts">
import { faqAnswerText } from '../../lib/faq-answer.mjs'

// Tulip + FlowFuse "better together" page. A static route beside the [...id].vue
// integration-node catch-all (as opcua.vue is), so /integrations/tulip-connector never falls into
// it. Same building blocks as /use-cases/mes/ (gradient bands, comparison table, framed
// capability rows, Faq, IndustryPageCta).
// The argument is FlowFuse's Better Together message applied to Tulip: the plant doesn't
// need fewer systems, it needs Tulip and the rest to work together. Nothing is torn out,
// every connection adds to the value of Tulip, and the return starts with the first one.
// Respect the partner: the gap is always data or work Tulip was never meant to own.
// Every section ends in a way to book a demo (the page exists to convert campaign traffic).
//
// Both videos are on FlowFuse's YouTube channel. The player only loads on click.
//  - Hero: the MES intro.
//  - Bottom: the Tulip Edge IO / Edge MC -> FlowFuse walkthrough (music, no voice).

const META_TITLE = 'Tulip Connector for Machines, ERP and Edge Devices | FlowFuse'
const META_DESCRIPTION = 'The Tulip connector for every PLC, your ERP and every Tulip Edge device. FlowFuse goes beyond Tulip\'s built-in connectors and runs on devices you own.'

const COMPARISON = [
    {
        area: 'Machine data',
        alone: 'The machines Tulip\'s connectors and Edge devices reach',
        together: 'Every PLC on the line, older machines included, [live in every app](/integrations/)',
    },
    {
        area: 'Edge devices',
        alone: 'Changed one device at a time',
        together: 'One update pushed to [every Tulip Edge device](/use-cases/remote-device-management/), with rollback and an audit log',
    },
    {
        area: 'Business systems',
        alone: 'Orders and results re-keyed, or built one connector at a time',
        together: 'Orders in from the ERP before the shift, results [back out as they happen](/use-cases/it-ot-middleware/)',
    },
    {
        area: 'AI',
        alone: 'AI features inside the operator apps',
        together: '[Agents](/ai/) that build and run the integrations behind the apps, with your approval',
    },
]

const APPLICATIONS = [
    {
        title: 'Give every Tulip app live machine data',
        description: 'FlowFuse reads every PLC and machine on the line, older ones included, and writes counts, states and alarms into Tulip with Tulip\'s own Node-RED nodes. Operators no longer have to type counts in by hand.',
        image: { src: '/images/integrations/tulip/node-red-tulip-machine-attribute.webp', alt: 'Tulip connector in FlowFuse on a Tulip Edge IO: a Filler PLC counts node feeds a good count function and Tulip\'s machine attribute node, with the debug panel showing new counts every second after a successful deploy', width: 1800, height: 957 },
        variant: 'indigo',
        link: { to: '/integrations/', label: 'Browse integrations' },
    },
    {
        title: 'Manage every Tulip Edge device from one place',
        description: 'Changing a flow no longer means going to each station. Push one update to every Edge IO and Edge MC device, see which ones are online, and roll back a bad change.',
        image: { src: '/images/integrations/tulip/tulip-edge-fleet.webp', alt: 'FlowFuse Remote Instances list filtered to Edge IO: six Tulip Edge IO devices for the filler, capper, labeler, case packer and QC lab lines, all online in Fleet Mode', width: 1800, height: 957 },
        variant: 'red',
        link: { to: '/use-cases/remote-device-management/', label: 'Learn about remote device management' },
    },
    {
        title: 'Connect Tulip to your ERP',
        description: 'Production orders reach Tulip before the shift starts, and what the line made, scrapped and checked goes back out as it happens. FlowFuse maps the fields, retries failed sends and keeps a record of every exchange.',
        // Drawn in the template (the `exchange` panel) rather than a picture: no existing
        // image shows ERP and Tulip together, and markup stays sharp at any width.
        image: { src: '', alt: '', width: 1800, height: 957 },
        exchange: true,
        variant: 'indigo',
        link: { to: '/use-cases/mes/', label: 'See how FlowFuse works alongside your MES' },
    },
]

const AGENTS = [
    {
        icon: 'i-heroicons-sparkles',
        title: 'AI builds the flows for you',
        description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what Tulip needs, such as the filler\'s good count every minute. It builds the flow and waits for your team\'s approval before it goes live.',
    },
    {
        icon: 'i-heroicons-chat-bubble-left-right',
        title: 'Bring the agent you already use',
        description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model. Agents reach only the teams you allow, and every action they take is logged.',
    },
    {
        icon: 'i-heroicons-cpu-chip',
        title: 'Agents that work with live line data',
        description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer why Line 2 slowed down from the same data Tulip shows.',
    },
]

const DEMO_STEPS = [
    { title: 'Add the device in FlowFuse', description: 'Create a Remote Instance and copy its configuration.' },
    { title: 'Open the device from Tulip', description: 'Go to Shop Floor, then Edge Devices, and log in to the device portal.' },
    { title: 'Turn on FlowFuse and paste the configuration', description: 'In Configure drivers, switch on the FlowFuse module, paste and save.' },
    { title: 'Send machine data to Tulip', description: 'Open the device\'s Node-RED editor in FlowFuse, add Tulip\'s node and deploy.' },
]

const FAQ = [
    {
        question: 'What is a Tulip connector?',
        answer: 'A Tulip connector links Tulip apps to another system. Tulip\'s built-in connectors call HTTP APIs and SQL databases when an app needs data, and its Edge devices read some machines directly. FlowFuse is a Tulip connector for everything around that: every PLC on the line, your ERP and every Tulip Edge device, managed from one place.',
    },
    {
        question: 'How is FlowFuse different from Tulip\'s built-in connectors?',
        answer: 'Tulip\'s built-in connectors are set up one at a time, and each one runs when an app calls it. FlowFuse runs continuously next to your machines: it reads PLCs and older equipment, cleans and labels the data, and writes it into Tulip as machine attributes and Tulip Tables. It also keeps ERP orders and results in sync, retries failed sends, and pushes one update to every Tulip Edge device. The two work together, and you keep the connectors you already have.',
    },
    {
        question: 'What does Tulip native mean?',
        answer: 'FlowFuse runs on the Tulip Edge devices you already have and sends data to Tulip through Tulip\'s own [Node-RED](/node-red/) nodes. The data arrives as machine attributes and Tulip Tables, so your operators keep the apps they use today.',
    },
    {
        question: 'Does FlowFuse replace Tulip?',
        answer: 'No, nothing is torn out. Tulip stays where your operators work, and FlowFuse connects it to the machines and systems around it, with AI agents that work with them. Every connection adds to the value of the Tulip apps you already have.',
    },
    {
        question: 'Tulip already runs Node-RED. What does FlowFuse add?',
        answer: 'Tulip puts Node-RED on each Edge device, and FlowFuse manages all of those devices together. You can [push one update to a group of devices](/docs/user/device-groups/), roll back a bad change with [snapshots](/docs/user/snapshots/), test it first in a [DevOps pipeline](/docs/user/devops-pipelines/), and see who changed what. FlowFuse also connects the machines and systems Tulip doesn\'t reach on its own.',
    },
    {
        question: 'Which Tulip devices work with FlowFuse?',
        answer: 'Tulip Edge IO and Edge MC devices on Tulip OS 57 or later have a FlowFuse module in their device portal. Switch it on, paste the configuration from FlowFuse, and the device shows up in your Remote Instances list. Tulip lists the Edge IO as a FlowFuse Certified Device, and its own guide, [Edge Devices and FlowFuse](https://support.tulip.co/docs/edge-devices-and-flowfuse), walks through the same setup. You can also run FlowFuse on your own gateways and servers next to Tulip.',
    },
    {
        question: 'How do AI agents work with Tulip data?',
        answer: '[FlowFuse Expert](/ai/) builds and changes the flows that feed Tulip, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
    },
    {
        question: 'Where does our production data go?',
        answer: 'Flows on your Edge devices run on your own network, so machine data goes only where those flows send it, such as Tulip or your own database. FlowFuse Cloud keeps your flows and settings in the EU, and your devices reach it through outbound connections. You can also [host FlowFuse yourself](/docs/install/). Our [security statement](/platform/security/) has the details.',
    },
    {
        question: 'How do we get started?',
        answer: '[Book a demo](/book-demo/) and tell us about one line. Our engineers work with your team to find the data and systems your Tulip apps aren\'t getting yet, build the first application with you, then help you roll it out to every plant.',
    },
]

// What FlowFuse connects on each side of Tulip. Node-RED has maintained nodes for each of
// these; keep the list to things a FlowFuse engineer would set up on a first project.
const CONNECTS = [
    {
        icon: 'i-heroicons-cpu-chip',
        title: 'Machines and PLCs',
        description: 'Read counts, states and alarms from the equipment on the line, older machines included.',
        items: ['Siemens S7', 'Allen-Bradley (EtherNet/IP)', 'Modbus TCP and RTU', 'OPC UA', 'MQTT', 'Serial and digital I/O'],
    },
    {
        icon: 'i-heroicons-building-office-2',
        title: 'Business systems',
        description: 'Bring orders in before the shift and send results back out as they happen.',
        items: ['SAP', 'Oracle', 'Microsoft Dynamics', 'SQL Server, PostgreSQL and MySQL', 'REST and SOAP APIs', 'Files and FTP'],
    },
    {
        icon: 'i-heroicons-squares-2x2',
        title: 'Inside Tulip',
        description: 'Data arrives in the shape your apps already use, on the devices you already have.',
        items: ['Machine attributes', 'Tulip Tables', 'Tulip APIs', 'Tulip Edge IO', 'Tulip Edge MC', 'Tulip\'s Node-RED nodes'],
    },
]

const BREADCRUMB = [
    { label: 'Integrations', to: '/integrations/' },
    { label: 'Tulip Connector' },
]

const FRAME_VARIANTS = {
    indigo: { backdrop: 'from-indigo-400 via-indigo-300 to-indigo-100', border: 'border-indigo-300' },
    red: { backdrop: 'from-red-200 via-red-100 to-red-50', border: 'border-red-100' },
}

useSeoMeta({
    title: META_TITLE.replace(/ \| FlowFuse$/, ''),
    description: META_DESCRIPTION,
    ogTitle: META_TITLE,
    ogDescription: META_DESCRIPTION,
    ogImage: 'https://flowfuse.com/images/integrations/tulip/tulip-edge-fleet.webp',
    ogUrl: 'https://flowfuse.com/integrations/tulip-connector/',
    twitterSite: '@FlowFuseinc',
})

useSchemaOrg([
    defineWebPage({ '@type': 'FAQPage' }),
    ...FAQ.map(item => defineQuestion({ question: item.question, answer: faqAnswerText(item.answer) })),
    // Both videos are on FlowFuse's YouTube channel; dates are their YouTube publish dates.
    defineVideo({
        name: 'Get more from your MES without replacing it',
        description: 'How FlowFuse works alongside an MES such as Tulip: engineers build the first application with your team and connect it to the machines and systems around it.',
        thumbnailUrl: 'https://flowfuse.com/images/integrations/tulip/flowfuse-mes-intro-poster.webp',
        embedUrl: 'https://www.youtube.com/embed/oQKx0rKMU2o',
        uploadDate: '2026-12-09',
    }),
    defineVideo({
        name: 'How to connect a Tulip Edge IO or Edge MC to FlowFuse',
        description: 'Set up the FlowFuse Tulip connector on a Tulip Edge device: add a Remote Instance, switch on the FlowFuse module in the device portal, and send machine data to Tulip.',
        thumbnailUrl: 'https://flowfuse.com/images/integrations/tulip/tulip-edge-devices-flowfuse-poster.webp',
        embedUrl: 'https://www.youtube.com/embed/At2U-BGB8y8',
        uploadDate: '2026-12-09',
    }),
])
</script>

<template>
  <div class="w-full text-gray-700">
    <section class="tulip-gradient w-full px-6 pt-16 md:pt-20 pb-20">
      <div class="max-w-screen-lg mx-auto grid md:grid-cols-[5fr_6fr] gap-12 items-center">
        <div class="max-md:text-center">
          <Breadcrumbs :items="BREADCRUMB" class="mb-6 max-md:justify-center" />
          <p class="m-0 flex items-center gap-3 max-md:justify-center text-sm text-gray-500">
            <img src="/images/mes-logos/tulip-logo.svg" alt="Tulip" width="126" height="40" class="h-6 w-auto">
            <span aria-hidden="true" class="text-lg text-gray-400">+</span>
            <img src="/images/ff-logo--wordmark--light.svg" alt="FlowFuse" class="h-5 w-auto">
          </p>
          <p class="mt-8 mb-0 text-sm font-semibold uppercase tracking-wide text-indigo-600">FlowFuse is Tulip native</p>
          <h1 class="mt-2 text-4xl md:text-5xl font-medium mb-0">
            The Tulip connector behind
            <span class="text-red-600">your apps and agents</span>
          </h1>
          <p class="mt-6 mb-0 text-gray-700">
            Your Tulip apps and agents are only as good as the data behind them. FlowFuse brings in that data from every
            machine and business system, and manages every Tulip Edge device from one place. It runs on hardware you already
            own, and our engineers build the first application with your team.
          </p>
          <div class="mt-8 flex gap-4 items-center max-md:justify-center flex-wrap">
            <CtaBookDemo variant="highlight" position="hero" />
            <a href="#demo" class="inline-flex items-center gap-1.5 text-indigo-600 hover:underline">
              See the Tulip connector in action
              <UIcon name="i-heroicons-arrow-long-down" class="w-5 h-5 shrink-0" />
            </a>
          </div>
        </div>
        <div class="overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-2xl">
          <LiteYoutube
              videoid="oQKx0rKMU2o"
              title="Get more from your MES without replacing it"
              poster="/images/integrations/tulip/flowfuse-mes-intro-poster.webp"
              class="!rounded-none"
          />
        </div>
      </div>
    </section>

    <section class="w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          Your plant doesn't need fewer systems. It needs Tulip and the rest to work
          <span class="text-indigo-600">better together</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">
          Tulip apps can only show operators the data that reaches them. Tulip's built-in connectors cover APIs and
          databases one app at a time. Without FlowFuse, machines go unread, orders get re-keyed and Edge devices are
          changed one at a time. FlowFuse closes that gap without tearing anything out.
        </p>
        <ul class="md:hidden mt-10 mb-0 px-6 py-8 list-none flex flex-col gap-10 rounded-lg border border-gray-200 bg-white">
          <li v-for="row in COMPARISON" :key="row.area" class="m-0">
            <h3 class="m-0 text-xl font-normal text-gray-800">{{ row.area }}</h3>
            <p class="mt-3 mb-0 text-sm text-gray-500">Tulip on its own</p>
            <p class="mt-1 mb-0 font-light text-gray-600">{{ row.alone }}</p>
            <p class="mt-4 mb-0 text-sm text-indigo-600">Tulip with FlowFuse</p>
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
                <th scope="col" class="w-[37%] px-5 py-4 bg-indigo-50 font-medium text-gray-700">Tulip on its own</th>
                <th scope="col" class="w-[45%] px-5 py-4 bg-indigo-600 font-medium text-white">Tulip with FlowFuse</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in COMPARISON" :key="row.area" class="border-t border-gray-200 align-top">
                <th scope="row" class="px-5 py-4 font-medium text-gray-700">{{ row.area }}</th>
                <td class="px-5 py-4 font-light text-gray-500">{{ row.alone }}</td>
                <td class="px-5 py-4 text-gray-800">
                  <InlineMarkdown :text="row.together" position="comparison-table" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 mb-0 text-sm text-gray-500">Tulip capabilities vary by plan, device and Tulip OS version.</p>
        <div class="mt-10 flex flex-col md:flex-row gap-6 md:items-center justify-between rounded-lg bg-indigo-50 px-6 py-6 max-md:text-center">
          <p class="m-0 text-lg text-gray-700">See what your Tulip apps are missing, and what it takes to connect them.</p>
          <CtaBookDemo variant="primary" position="comparison" class="shrink-0 max-md:mx-auto" />
        </div>
      </div>
    </section>

    <section class="w-full px-6 pb-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          Everything the Tulip connector <span class="text-indigo-600">reaches</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">
          Tulip's built-in connectors call an API or a database when an app asks. FlowFuse runs next to your machines all
          the time: it reads the line, cleans and labels the data, and keeps Tulip and your business systems in step.
        </p>
        <ul class="mt-10 mb-0 p-0 list-none grid md:grid-cols-3 gap-6">
          <li v-for="group in CONNECTS" :key="group.title" class="m-0 flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-6">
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

    <section class="tulip-gradient w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          What FlowFuse adds to <span class="text-indigo-600">every Tulip app</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">
          Our forward-deployed engineers build the first application with your team on one line, so it fits how your
          plant runs, then help you roll it out to every plant. The return starts with that first connection, not at the
          end of a migration.
        </p>

        <div class="mt-16 md:max-w-screen-lg mx-auto">
          <div
              v-for="(item, i) in APPLICATIONS"
              :key="item.title"
              class="flex flex-col md:flex-row gap-8 items-center mb-14 md:mb-20 last:mb-0"
              :class="{ 'md:flex-row-reverse': i % 2 === 1 }"
          >
            <div class="w-full max-w-[500px] md:max-w-none md:w-[50%] max-md:mt-5">
              <div class="relative" :style="{ aspectRatio: `${item.image.width} / ${item.image.height}` }">
                <div
                    class="absolute -top-5 w-full h-full rounded-lg bg-gradient-to-tl"
                    :class="[FRAME_VARIANTS[item.variant as keyof typeof FRAME_VARIANTS].backdrop, i % 2 === 0 ? '-left-5' : '-right-5']"
                    aria-hidden="true"
                />
                <div class="absolute inset-0 rounded-lg border-2 overflow-hidden bg-white flex items-center" :class="FRAME_VARIANTS[item.variant as keyof typeof FRAME_VARIANTS].border">
                  <div
                      v-if="item.exchange"
                      class="w-full h-full flex flex-col justify-center gap-4 px-3 sm:px-6"
                      role="img"
                      aria-label="Diagram: production orders flow from your ERP through FlowFuse into Tulip, and good count, scrap and quality results flow from Tulip back through FlowFuse to your ERP. FlowFuse maps the fields, retries failed sends and records every exchange."
                  >
                    <div class="grid grid-cols-[1fr_auto_1.25fr_auto_1fr] items-center gap-1.5 sm:gap-2">
                      <div class="rounded-md border border-gray-200 bg-gray-50 p-2 sm:p-3 text-center">
                        <UIcon name="i-heroicons-building-office-2" class="w-7 h-7 text-gray-500" aria-hidden="true" />
                        <p class="m-0 mt-1 text-sm font-medium text-gray-700">Your ERP</p>
                        <p class="m-0 text-xs text-gray-500 max-sm:hidden">SAP, Oracle, Dynamics</p>
                      </div>
                      <div class="flex flex-col gap-3 text-indigo-500" aria-hidden="true">
                        <UIcon name="i-heroicons-arrow-long-right" class="w-6 h-6" />
                        <UIcon name="i-heroicons-arrow-long-left" class="w-6 h-6" />
                      </div>
                      <div class="rounded-md border-2 border-indigo-300 bg-indigo-50 p-2 sm:p-3 text-center">
                        <img src="/images/ff-logo--wordmark--light.svg" alt="" class="h-4 w-auto mx-auto">
                        <ul class="m-0 mt-2 p-0 list-none text-xs text-gray-600 leading-5 max-sm:hidden">
                          <li class="m-0">Maps the fields</li>
                          <li class="m-0">Retries failed sends</li>
                          <li class="m-0">Records every exchange</li>
                        </ul>
                      </div>
                      <div class="flex flex-col gap-3 text-indigo-500" aria-hidden="true">
                        <UIcon name="i-heroicons-arrow-long-right" class="w-6 h-6" />
                        <UIcon name="i-heroicons-arrow-long-left" class="w-6 h-6" />
                      </div>
                      <div class="rounded-md border border-gray-200 bg-gray-50 p-2 sm:p-3 text-center">
                        <img src="/images/mes-logos/tulip-logo.svg" alt="" class="h-5 w-auto mx-auto">
                        <p class="m-0 mt-2 text-xs text-gray-500">Operator apps</p>
                      </div>
                    </div>
                    <p class="m-0 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-gray-500">
                      <span><span class="text-indigo-600">&rarr;</span> Production orders</span>
                      <span><span class="text-indigo-600">&larr;</span> Good count, scrap, quality results</span>
                    </p>
                  </div>
                  <img
                      v-else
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

    <section class="w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          Agents for Tulip that <span class="text-indigo-600">do the work</span>, with your approval.
        </h2>
        <ul class="mt-10 mb-0 p-0 list-none grid md:grid-cols-3 gap-6">
          <li v-for="(item, i) in AGENTS" :key="item.title" class="m-0 flex flex-col gap-3 rounded-lg border border-indigo-100 bg-indigo-50/50 p-6">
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

    <section id="demo" class="w-full px-6 py-20 bg-gray-50 scroll-mt-20">
      <div class="max-w-screen-lg mx-auto">
        <p class="m-0 text-sm font-semibold uppercase tracking-wide text-indigo-600">See it on a Tulip Edge device</p>
        <h2 class="mt-2 max-w-3xl">
          Set up the Tulip connector on an Edge IO or Edge MC <span class="text-indigo-600">in four steps</span>.
        </h2>
        <div class="mt-10 overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-xl">
          <LiteYoutube
              videoid="At2U-BGB8y8"
              title="How to connect a Tulip Edge IO or Edge MC to FlowFuse"
              poster="/images/integrations/tulip/tulip-edge-devices-flowfuse-poster.webp"
              class="!rounded-none !max-w-none !h-auto"
          />
        </div>
        <ol class="mt-10 mb-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <li v-for="(step, i) in DEMO_STEPS" :key="step.title" class="m-0 flex flex-col gap-2">
            <span class="text-sm font-semibold text-indigo-600">Step {{ i + 1 }}</span>
            <span class="font-medium text-gray-700">{{ step.title }}</span>
            <span class="text-sm text-gray-500">{{ step.description }}</span>
          </li>
        </ol>
        <p class="mt-8 mb-0 text-sm text-gray-500">
          Tulip documents the same setup in its knowledge base:
          <a href="https://support.tulip.co/docs/edge-devices-and-flowfuse" target="_blank" rel="noopener" class="text-indigo-600 hover:underline">Edge Devices and FlowFuse</a>.
        </p>
        <div class="mt-12 flex flex-col md:flex-row gap-6 md:items-center justify-between rounded-lg border border-indigo-100 bg-white px-6 py-6 max-md:text-center">
          <p class="m-0 text-lg text-gray-700">Our engineers set this up with your team and build the first application on it.</p>
          <CtaBookDemo variant="primary" position="demo" class="shrink-0 max-md:mx-auto" />
        </div>
      </div>
    </section>

    <section class="w-full px-6 pt-20 pb-10">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="mb-1 text-center md:text-left">Tulip connector <span class="text-indigo-600">FAQs</span></h2>
        <Faq :faq="FAQ" />
      </div>
    </section>

    <IndustryPageCta
        heading="Get the full value of Tulip."
        description="Book a demo and tell us about one line. One of our engineers will show you the data and systems your Tulip apps aren't getting yet, and build the first connection with you."
    />
  </div>
</template>

<style scoped>
.tulip-gradient {
    background: linear-gradient(100deg, var(--color-indigo-50) 0%, white 50%, color-mix(in oklab, var(--color-red-50) 70%, white) 100%);
}
</style>
