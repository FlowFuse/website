import type { ConnectorPageContent } from '../../types/connector-page'

// Siemens Opcenter + FlowFuse. FlowFuse has no partnership with Siemens, so the page says
// "works alongside" and ends with a trademark line.
//
// SEO: target keyword "Opcenter Connect" (Siemens' Opcenter integration layer).
// It appears in the URL, title, H1, the "Everything…" H2, breadcrumb, the FAQ heading and the first FAQ.
// The H1 leads with the product name plus "connector" and says FlowFuse works alongside the keyword product.
// The eyebrow says "Works alongside" because FlowFuse is not a partner of the vendor.
// FlowFuse is not Opcenter Connect: the copy extends the customer's system past it and never claims to be it.
//
// The hero video is "Siemens Opcenter + FlowFuse" on FlowFuse's YouTube channel. Its title,
// description and date go into the VideoObject structured data, so keep them true to the video.

const SIEMENS_LOGO = { src: '/images/mes-logos/siemens-logo.svg', alt: 'Siemens', width: 210, height: 50, class: 'h-5' }

const page: ConnectorPageContent = {
    path: '/integrations/opcenter-connect/',
    name: 'Siemens Opcenter',
    shortName: 'Opcenter',
    breadcrumb: 'Opcenter Connect',
    logo: SIEMENS_LOGO,

    metaTitle: 'Beyond Opcenter Connect: Opcenter to Every Machine | FlowFuse',
    metaDescription: 'Take Siemens Opcenter beyond Opcenter Connect. FlowFuse connects it to every PLC on the line, your ERP and every plant, and runs on hardware you own.',
    ogImage: 'https://flowfuse.com/images/use-cases/mes/flow-editor.webp',

    hero: {
        eyebrow: 'Works alongside Siemens Opcenter',
        heading: 'The Opcenter connector that works alongside',
        highlight: 'Opcenter Connect',
        intro: 'On a lot of lines running Opcenter, someone still types counts in by hand and the older machines were never connected. FlowFuse reads the PLCs on every machine and sends counts, states and alarms to Opcenter as they happen. Our engineers build the first application with your team.',
        demoLinkLabel: 'See how it works',
    },

    video: {
        id: 'dvGbCsoJ38k',
        title: 'Siemens Opcenter + FlowFuse',
        description: 'How FlowFuse works alongside Siemens Opcenter: it reads the PLCs on every machine, older ones included, and gets that data to Opcenter through the interfaces Opcenter already has. Nothing is ripped out.',
        poster: '/images/integrations/siemens-opcenter/siemens-opcenter-flowfuse-poster.webp',
        uploadDate: '2026-12-28',
    },

    together: {
        heading: 'Opcenter and FlowFuse are',
        highlight: 'better\u00a0together',
        intro: 'Opcenter can only track what reaches it. Opcenter Connect and Siemens Industrial Edge cover networked equipment such as S7 and OPC UA devices. Older machines without an interface often get read by hand, and small changes wait in the IT backlog. FlowFuse closes that gap without tearing anything out.',
        rows: [
            {
                area: 'Machine data',
                alone: 'Networked equipment through Opcenter Connect and Siemens Industrial Edge',
                together: 'Every PLC on the line, older machines included, [feeding Opcenter as it runs](/integrations/)',
            },
            {
                area: 'Changes',
                alone: 'Small changes wait for a specialist',
                together: 'Made by your own engineers in [low-code flows](/node-red/), reviewed and versioned',
            },
            {
                area: 'Business systems',
                alone: 'Orders and results moved by Opcenter Connect or custom code',
                together: 'Orders in from the ERP before the shift, results [back out as they happen](/use-cases/it-ot-middleware/)',
            },
            {
                area: 'AI',
                alone: 'AI only sees what reaches Opcenter',
                together: '[Agents](/ai/) that build and run the integrations behind Opcenter, with your approval',
            },
        ],
        footnote: 'Opcenter capabilities vary by product, version and how it was implemented at your plant.',
        cta: 'See what Opcenter is missing on your line, and what it takes to connect it.',
    },

    connects: {
        heading: 'Everything the Opcenter connector reaches beyond',
        highlight: 'Opcenter Connect',
        intro: 'FlowFuse runs next to your machines all the time. It reads the line, cleans and labels the data, and keeps Opcenter and your business systems in step.',
        groups: [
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
                title: 'Into Opcenter',
                description: 'Data arrives through the interfaces Siemens provides for Opcenter, so your MES team keeps control of the model.',
                items: ['Opcenter REST APIs', 'Opcenter Connect', 'OPC UA', 'MQTT', 'Files'],
            },
        ],
    },

    applications: {
        heading: 'What FlowFuse adds to',
        highlight: 'Opcenter',
        intro: 'Our forward-deployed engineers build the first application with your team on one line, so it fits how your plant runs, then help you roll it out to every plant. You start seeing a return with that first line.',
        items: [
            {
                title: 'Give Opcenter live machine data',
                description: 'FlowFuse reads every PLC and machine on the line, older ones included, and sends counts, states and alarms to Opcenter as they happen. Operators no longer have to type counts in by hand, and Opcenter tracks what the line made.',
                image: { src: '/images/use-cases/mes/flow-editor.webp', alt: 'A FlowFuse flow reading PLC and Modbus data and publishing it to production topics', width: 1284, height: 846 },
                variant: 'indigo',
                link: { to: '/integrations/', label: 'Browse integrations' },
            },
            {
                title: 'Connect Opcenter to your ERP',
                description: 'Production orders reach Opcenter before the shift starts, and what the line made, scrapped and checked goes back out as it happens. FlowFuse maps the fields, retries failed sends and keeps a record of every exchange.',
                // Drawn rather than a picture: no existing image shows an ERP and Opcenter together.
                exchange: {
                    label: 'Diagram: production orders flow from your ERP through FlowFuse into Siemens Opcenter, and good count, scrap and quality results flow from Opcenter back through FlowFuse to your ERP. FlowFuse maps the fields, retries failed sends and records every exchange.',
                    left: { icon: 'i-heroicons-building-office-2', title: 'Your ERP', subtitle: 'SAP, Oracle, Dynamics' },
                    right: { logo: SIEMENS_LOGO, title: 'Opcenter', subtitle: 'Execution' },
                    middle: ['Maps the fields', 'Retries failed sends', 'Records every exchange'],
                    forward: 'Production orders',
                    back: 'Good count, scrap, quality results',
                },
                variant: 'indigo',
                link: { to: '/use-cases/mes/', label: 'See how FlowFuse works alongside your MES' },
            },
            {
                title: 'Roll it out to every plant',
                description: 'Build the Opcenter integration once, test it, then push the same version to every plant through a [DevOps pipeline](/docs/user/devops-pipelines/). Each plant runs the same flows instead of its own one-off project, and a bad change rolls back with a [snapshot](/docs/user/snapshots/).',
                image: { src: '/images/teams/pipelines-plants.webp', alt: 'FlowFuse DevOps pipeline pushing Development to Staging, then Staging to Production, where every device in the America group moves to the new snapshot', width: 1600, height: 1077 },
                variant: 'red',
                link: { to: '/use-cases/remote-device-management/', label: 'Learn about remote device management' },
            },
        ],
    },

    proof: {
        eyebrow: 'From our customers',
        heading: 'What manufacturers say about',
        highlight: 'FlowFuse',
        quotes: [
            {
                text: 'Without FlowFuse, I would be able to support maybe one production unit, but that\'s it. FlowFuse gives us the chance to deliver what the business asks us for while maintaining our small team size.',
                role: 'Felix Reck, IT Application Manager',
                company: 'Walter Tools',
                link: { to: '/customer-stories/multi-plant-machine-data-collection/', label: 'Read the Walter Tools story' },
            },
            {
                text: 'If FlowFuse hadn\'t come along when it did, I honestly don\'t know what I would have done. Keeping all the devices in sync and all the code in sync, without a platform that pulls it all together, would have been nearly impossible.',
                role: 'Josh Dudley, Manufacturing and Automation Engineer',
                company: 'Abrasive Technology',
                link: { to: '/customer-stories/precision-manufacturing-shop-floor-automation/', label: 'Read the Abrasive Technology story' },
            },
        ],
    },

    agents: {
        heading: 'AI agents for Opcenter that',
        highlight: 'do the work',
        tail: '',
        items: [
            {
                icon: 'i-heroicons-sparkles',
                title: 'AI builds the flows for you',
                description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what Opcenter needs, such as the press line\'s good count every minute. It builds the flow and waits for your team\'s approval before it goes live.',
            },
            {
                icon: 'i-heroicons-chat-bubble-left-right',
                title: 'Bring the agent you already use',
                description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model. Agents reach only the teams you allow, and every action they take is logged.',
            },
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Agents that work with live line data',
                description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer why Line 2 slowed down from the same data Opcenter sees.',
            },
        ],
    },

    steps: {
        eyebrow: 'How it works',
        heading: 'Your first Opcenter line',
        highlight: 'in four steps',
        items: [
            { title: 'You pick one line', description: 'Tell us which line and what Opcenter is missing there today.' },
            { title: 'We connect the machines', description: 'FlowFuse runs on a gateway or server you own and reads the PLCs on that line.' },
            { title: 'We connect Opcenter', description: 'We map the data to the interfaces Opcenter already has, with your MES team.' },
            { title: 'Roll out to every plant', description: 'The tested flows go to every site through a DevOps pipeline.' },
        ],
        cta: 'Our engineers set this up with your team and build the first application on it.',
    },

    faq: [
        {
            question: 'What is Opcenter Connect?',
            answer: 'Opcenter Connect is Siemens\' integration layer for the Opcenter portfolio. FlowFuse works alongside it. It connects Opcenter to every PLC on the line, your ERP and the other systems in the plant, all managed from one place.',
        },
        {
            question: 'Does FlowFuse replace Opcenter?',
            answer: 'No, nothing is torn out. Opcenter stays your MES, and FlowFuse connects it to the machines and systems it doesn\'t reach on its own, with AI agents that work with them. Every connection adds to the value of the Opcenter you already have.',
        },
        {
            question: 'How does FlowFuse connect to Opcenter?',
            answer: 'Through the interfaces Siemens provides for Opcenter, such as its REST APIs, or the OPC UA, MQTT and file adapters in Opcenter Connect. Which ones fit depends on your Opcenter products, version and how it was implemented, so our engineers agree the approach with your MES team on the first line.',
        },
        {
            question: 'Which machines can FlowFuse read?',
            answer: 'Siemens S7, Allen-Bradley, Modbus, OPC UA and MQTT devices, and older machines through serial and digital I/O. Node-RED has thousands of [integrations](/integrations/), so machines from different vendors and decades feed Opcenter the same way.',
        },
        {
            question: 'Do we need Siemens to set this up?',
            answer: 'No. FlowFuse is independent of Siemens and uses the interfaces Opcenter already has, so it doesn\'t change your Opcenter configuration or support. Our engineers work with your MES team and your Opcenter partner if you have one.',
        },
        {
            question: 'How do AI agents work with Opcenter data?',
            answer: '[FlowFuse Expert](/ai/) builds and changes the flows that feed Opcenter, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
        },
        {
            question: 'Where does our production data go?',
            answer: 'Flows on your own gateways and servers run on your network, so machine data goes only where those flows send it, such as Opcenter or your own database. FlowFuse Cloud keeps your flows and settings in the EU, and your devices reach it through outbound connections. You can also [host FlowFuse yourself](/docs/install/). Our [security statement](/platform/security/) has the details.',
        },
        {
            question: 'How do we get started?',
            answer: '[Book a demo](/book-demo/) and tell us about one line. Our engineers work with your team to find the machine data and systems Opcenter isn\'t getting yet, build the first application with you, then help you roll it out to every plant.',
        },
    ],

    closing: {
        heading: 'Get the full value of Opcenter',
        description: 'Book a demo and tell us about one line. One of our engineers will show you the data and systems Opcenter isn\'t getting yet, and build the first connection with you.',
    },

    trademarks: 'Siemens is a registered trademark of Siemens Trademark GmbH & Co. KG. Opcenter is a registered trademark of Siemens AG. FlowFuse is not affiliated with or endorsed by Siemens.',
}

export default page
