<script setup lang="ts">
import { faqAnswerText } from '../../lib/faq-answer.mjs'

// Tulip + FlowFuse "better together" page. A static route beside the [...id].vue
// integration-node catch-all (as opcua.vue is), so /integrations/tulip never falls into
// it. Same building blocks as /use-cases/mes/ (gradient bands, comparison table, framed
// capability rows, Faq, IndustryPageCta).
// The argument throughout: Tulip is where operators work, and it gets its full value
// once FlowFuse supplies the machine data, the business systems and the agents behind it.
// Respect the partner: the gap is always data or work Tulip was never meant to own.
//
// Videos are self-hosted MP4 with sound, so neither autoplays: preload="none" keeps
// their ~9 MB each off the page until someone presses play.
//  - Hero: the MES Sendspark intro, cut for the web in Docker/tulip-better-together-page
//    (cut.sh): "Hey watermelon" and the email-only "reply MES" ask are removed.
//  - Bottom: the Tulip Edge IO / Edge MC -> FlowFuse walkthrough (music, no voice).

const META_TITLE = 'Tulip + FlowFuse: Business Applications and Agents for Tulip'
const META_DESCRIPTION = 'Get the full value from Tulip with FlowFuse: live machine data, ERP and MES integration, governed AI agents, and every Tulip Edge device managed from one place.'

const COMPARISON = [
    {
        area: 'Role',
        tulip: 'The apps operators use on every shift: work instructions, quality checks, production tracking',
        flowfuse: 'The business applications behind those apps: [machine connectivity](/integrations/), system integration, logic and alerts',
    },
    {
        area: 'Data',
        tulip: 'What operators enter, and what reaches its connectors and Edge devices',
        flowfuse: 'Live data from PLCs, older machines and business systems over [OPC UA](/integrations/opcua/), [Modbus](/integrations/node-red-contrib-modbus/), S7, MQTT and REST, cleaned and labelled before it reaches Tulip',
    },
    {
        area: 'Business systems',
        tulip: 'Tables, connectors and its own APIs',
        flowfuse: 'Work orders in from your ERP, completions and quality results back out, through [the interfaces each system already exposes](/use-cases/it-ot-middleware/)',
    },
    {
        area: 'AI',
        tulip: 'AI features inside the apps operators use',
        flowfuse: '[FlowFuse Expert](/ai/) builds and changes the integrations, and the agents your company already approved work with live line data, scoped by team and logged',
    },
    {
        area: 'Edge devices',
        tulip: 'Edge IO and Edge MC connect equipment at the station',
        flowfuse: 'Node-RED on every Tulip Edge device, [managed from one place](/use-cases/remote-device-management/) with snapshots, rollback and an audit log',
    },
    {
        area: 'Scale',
        tulip: 'Apps shared across stations and sites',
        flowfuse: 'The same flow [promoted through pipelines](/docs/user/devops-pipelines/) to every line and plant',
    },
]

const APPLICATIONS = [
    {
        title: 'Give every Tulip app live machine data',
        description: 'FlowFuse reads the PLCs and machines on your line, including the older ones nothing else talks to, and writes the values into Tulip with Tulip\'s own Node-RED nodes. Operators see real counts, states and alarms in the apps they already use, without typing them in.',
        image: { src: '/images/integrations/tulip/node-red-tulip-machine-attribute.webp', alt: 'FlowFuse Node-RED editor on a Tulip Edge IO: a Filler PLC counts node feeds a good count function and Tulip\'s machine attribute node, with the debug panel showing new counts every second after a successful deploy', width: 1800, height: 957 },
        variant: 'indigo',
        link: { to: '/integrations/', label: 'Browse integrations' },
    },
    {
        title: 'Connect Tulip to the rest of the business',
        description: 'Bring production orders from your ERP into Tulip before the shift starts, and send what the line made, scrapped and checked back out as it happens. FlowFuse handles the mapping, the retries and the record of what was sent, so Tulip and your business systems agree.',
        image: { src: '/vs/images/flowfuse-tulip.png', alt: 'Diagram: FlowFuse connects Modbus, OPC UA, Siemens S7, serial port, BACnet and sensors, then cleans, normalizes and enriches the data with Node-RED and delivers complete, accurate data into Tulip in real time', width: 2000, height: 490 },
        variant: 'red',
        link: { to: '/use-cases/mes/', label: 'See how FlowFuse works alongside your MES' },
    },
    {
        title: 'Manage every Tulip Edge device from one place',
        description: 'Tulip Edge IO and Edge MC devices connect to FlowFuse from the Tulip device portal. From there you can see which devices are online, open each one\'s Node-RED editor, roll back a bad change, and push the same flow to every station.',
        image: { src: '/images/integrations/tulip/tulip-edge-fleet.webp', alt: 'FlowFuse Remote Instances list filtered to Edge IO: six Tulip Edge IO devices for the filler, capper, labeler, case packer and QC lab lines, all online in Fleet Mode', width: 1800, height: 957 },
        variant: 'indigo',
        link: { to: '/use-cases/remote-device-management/', label: 'Learn about remote device management' },
    },
]

const AGENTS = [
    {
        icon: 'i-heroicons-sparkles',
        title: 'Ask for it, and AI builds it',
        description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what Tulip needs, such as the filler\'s good count every minute or an alert when a station stops. It builds the flow, explains it, and waits for your team to approve it before it goes live.',
    },
    {
        icon: 'i-heroicons-chat-bubble-left-right',
        title: 'Bring the agent you already use',
        description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model to FlowFuse. Agents reach only the teams you allow, and every action they take is in the audit log.',
    },
    {
        icon: 'i-heroicons-cpu-chip',
        title: 'Agents that work with live line data',
        description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer why Line 2 slowed down from the same machine data Tulip shows, or [run your own model at the edge](/docs/flowfuse-nodes/ai/onnx/).',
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
        question: 'Does FlowFuse replace Tulip?',
        answer: 'No. Tulip is where your operators work, and it should stay that way. FlowFuse supplies what Tulip apps need from the rest of the plant: machine data, business systems, and the logic and agents that act on them. Together they give you apps operators like using that run on complete, live data.',
    },
    {
        question: 'Which Tulip devices work with FlowFuse?',
        answer: 'Tulip Edge IO and Edge MC devices on Tulip OS 57 or later have a FlowFuse module in their device portal. Switch it on, paste the configuration from FlowFuse, and the device shows up in your Remote Instances list. You can also run FlowFuse on your own gateways and servers next to Tulip.',
    },
    {
        question: 'How does data get from FlowFuse into Tulip?',
        answer: 'Tulip publishes its own Node-RED nodes, which write machine attributes and work with Tulip Tables. FlowFuse can also call Tulip\'s APIs directly. Either way, the data is read, cleaned and labelled in FlowFuse first, so it arrives in Tulip in the shape your apps expect.',
    },
    {
        question: 'How do AI agents work with Tulip data?',
        answer: '[FlowFuse Expert](/ai/) builds and changes the flows that feed Tulip, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
    },
    {
        question: 'What is FlowFuse built on?',
        answer: 'FlowFuse is built on [Node-RED](/node-red/), the open-source, low-code platform widely used in industrial automation. FlowFuse adds what production use requires: [built-in AI](/ai/), [team collaboration](/docs/user/team/), [version control](/docs/user/snapshots/), [deployment pipelines](/docs/user/devops-pipelines/), [role-based access](/docs/user/role-based-access-control/), [audit logs](/platform/security/), and [management of applications across sites](/product/fleet/).',
    },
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
    ogUrl: 'https://flowfuse.com/integrations/tulip/',
    twitterSite: '@FlowFuseinc',
})

useSchemaOrg([
    defineWebPage({ '@type': 'FAQPage' }),
    ...FAQ.map(item => defineQuestion({ question: item.question, answer: faqAnswerText(item.answer) })),
])
</script>

<template>
  <div class="w-full text-gray-700">
    <section class="tulip-gradient w-full px-6 pt-16 md:pt-20 pb-20">
      <div class="max-w-screen-lg mx-auto grid md:grid-cols-[5fr_6fr] gap-12 items-center">
        <div class="max-md:text-center">
          <p class="m-0 flex items-center gap-3 max-md:justify-center text-sm text-gray-500">
            <img src="/images/mes-logos/tulip-logo.svg" alt="Tulip" width="126" height="40" class="h-6 w-auto">
            <span aria-hidden="true" class="text-lg text-gray-400">+</span>
            <img src="/images/ff-logo--wordmark--light.svg" alt="FlowFuse" class="h-5 w-auto">
          </p>
          <h1 class="mt-6 text-4xl md:text-5xl font-medium mb-0">
            Business applications and agents
            <span class="text-red-600">for Tulip</span>
          </h1>
          <p class="mt-6 mb-0 text-gray-700">
            Tulip gives operators the apps they use every shift. FlowFuse gives those apps the machine data,
            the business systems and the AI agents behind them, so you get the full value of Tulip on every line.
          </p>
          <div class="mt-8 flex gap-4 items-center max-md:justify-center flex-wrap">
            <CtaBookDemo variant="highlight" position="hero" />
            <a href="#demo" class="inline-flex items-center gap-1.5 text-indigo-600 hover:underline">
              See Tulip connect to FlowFuse
              <UIcon name="i-heroicons-arrow-long-down" class="w-5 h-5 shrink-0" />
            </a>
          </div>
        </div>
        <div class="overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-2xl">
          <video
              class="block w-full h-auto"
              poster="/images/integrations/tulip/flowfuse-mes-intro-poster.webp"
              width="1920"
              height="1080"
              preload="none"
              controls
              playsinline
              aria-label="Video, 55 seconds: FlowFuse works alongside the system you already run, keeping it as the system of record while connecting the machines it can't reach, building apps with AI and rolling them out to every site."
          >
            <source src="/images/integrations/tulip/flowfuse-mes-intro.mp4" type="video/mp4">
          </video>
        </div>
      </div>
    </section>

    <section class="w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          Tulip + FlowFuse are <span class="text-indigo-600">better together</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">
          Tulip is built for the people on the floor, and it does that well. Its apps can only be as complete as the
          data and systems behind them. Here's what each side brings.
        </p>
        <ul class="md:hidden mt-10 mb-0 px-6 py-8 list-none flex flex-col gap-12 rounded-lg border border-gray-200 bg-white">
          <li v-for="row in COMPARISON" :key="row.area" class="m-0">
            <h3 class="m-0 text-xl font-normal text-gray-800">{{ row.area }}</h3>
            <p class="mt-4 mb-0 text-indigo-600">Tulip</p>
            <p class="mt-1 mb-0 font-light text-gray-700">{{ row.tulip }}</p>
            <p class="mt-5 mb-0 text-indigo-600">FlowFuse</p>
            <p class="mt-1 mb-0 font-light text-gray-700">
              <InlineMarkdown :text="row.flowfuse" position="comparison-table" />
            </p>
          </li>
        </ul>
        <div class="max-md:hidden mt-10 overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table class="w-full min-w-[680px] table-fixed text-left">
            <thead>
              <tr>
                <th scope="col" class="w-[20%] px-5 py-4 bg-indigo-50 font-medium text-gray-700">Area</th>
                <th scope="col" class="w-[36%] px-5 py-4 bg-indigo-50 font-medium text-gray-700">Tulip</th>
                <th scope="col" class="w-[44%] px-5 py-4 bg-indigo-600 font-medium text-white">FlowFuse</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in COMPARISON" :key="row.area" class="border-t border-gray-200 align-top">
                <th scope="row" class="px-5 py-5 font-medium text-gray-700">{{ row.area }}</th>
                <td class="px-5 py-5 font-light text-gray-600">{{ row.tulip }}</td>
                <td class="px-5 py-5 font-light text-gray-700">
                  <InlineMarkdown :text="row.flowfuse" position="comparison-table" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-6 mb-0 text-sm text-gray-500">Tulip capabilities vary by plan, device and Tulip OS version.</p>
      </div>
    </section>

    <section class="tulip-gradient w-full px-6 py-20">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="max-w-3xl">
          Business applications that <span class="text-indigo-600">complete your Tulip apps</span>.
        </h2>
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">
          FlowFuse engineers work alongside your team to deliver the first application on one line, then leave you a
          foundation you can run and extend across every plant.
        </p>

        <div class="mt-20 md:max-w-screen-lg mx-auto">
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
                  <img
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
        <p class="mt-4 mb-0 max-w-3xl text-gray-600">
          AI in FlowFuse builds and runs the work behind your Tulip apps. Your team decides what goes live, and
          every change and every agent action is recorded.
        </p>
        <ul class="mt-12 mb-0 p-0 list-none grid md:grid-cols-3 gap-6">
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
          Connect a Tulip Edge IO or Edge MC to FlowFuse <span class="text-indigo-600">in four steps</span>.
        </h2>
        <div class="mt-10 overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-xl">
          <video
              class="block w-full h-auto"
              poster="/images/integrations/tulip/tulip-edge-devices-flowfuse-poster.webp"
              width="1920"
              height="1080"
              preload="none"
              controls
              playsinline
              aria-label="Video, 84 seconds, music only: adding a Tulip Edge IO as a Remote Instance in FlowFuse, opening it from Tulip's Edge Devices page, switching on the FlowFuse module in the device portal and pasting the configuration, then deploying a Node-RED flow that sends filler counts to Tulip with Tulip's machine attribute node."
          >
            <source src="/images/integrations/tulip/tulip-edge-devices-flowfuse.mp4" type="video/mp4">
          </video>
        </div>
        <ol class="mt-10 mb-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <li v-for="(step, i) in DEMO_STEPS" :key="step.title" class="m-0 flex flex-col gap-2">
            <span class="text-sm font-semibold text-indigo-600">Step {{ i + 1 }}</span>
            <span class="font-medium text-gray-700">{{ step.title }}</span>
            <span class="text-sm text-gray-500">{{ step.description }}</span>
          </li>
        </ol>
      </div>
    </section>

    <EnterpriseSecurity />

    <section class="w-full px-6 pt-20 pb-10">
      <div class="max-w-screen-lg mx-auto">
        <h2 class="mb-1 text-center md:text-left">Tulip + FlowFuse: <span class="text-indigo-600">FAQs</span></h2>
        <p class="mt-3 mb-0 text-gray-600 text-center md:text-left">
          Answers for teams running Tulip who want more from it.
        </p>
        <Faq :faq="FAQ" />
      </div>
    </section>

    <IndustryPageCta
        heading="Ready to get more from Tulip?"
        description="Bring one line where Tulip needs data or a system it isn't getting today. We'll bring an engineer and work out the first step together."
    />
  </div>
</template>

<style scoped>
.tulip-gradient {
    background: linear-gradient(100deg, var(--color-indigo-50) 0%, white 50%, color-mix(in oklab, var(--color-red-50) 70%, white) 100%);
}
</style>
