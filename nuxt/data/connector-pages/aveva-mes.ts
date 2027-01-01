import type { ConnectorPageContent } from '../../types/connector-page'

// AVEVA MES + FlowFuse. FlowFuse has no partnership with AVEVA, so the page says
// "works alongside" and ends with a trademark line.
//
// SEO: target keyword "AVEVA Connect" (AVEVA's industrial cloud platform).
// It appears in the URL, title, H1, the "Everything…" H2, breadcrumb, the FAQ heading and the first FAQ.
// The H1 leads with the product name plus "connector" and says FlowFuse works alongside the keyword product.
// FlowFuse is not AVEVA Connect: the copy extends the customer's system past it and never claims to be it.
//
// The hero video is "AVEVA MES + FlowFuse" on FlowFuse's YouTube channel. Its title, description
// and date go into the VideoObject structured data, so keep them true to the video.

const AVEVA_LOGO = { src: '/images/mes-logos/aveva-logo.svg', alt: 'AVEVA', width: 109, height: 25, class: 'h-5' }

const page: ConnectorPageContent = {
    path: '/integrations/aveva-connect/',
    name: 'AVEVA MES',
    shortName: 'AVEVA MES',
    breadcrumb: 'AVEVA Connect',
    logo: AVEVA_LOGO,

    metaTitle: 'Beyond AVEVA Connect: AVEVA MES to Every Machine | FlowFuse',
    metaDescription: 'Take AVEVA MES beyond AVEVA Connect. FlowFuse connects it to every PLC on the line, your ERP and every plant, and runs on the hardware you own.',
    ogImage: 'https://flowfuse.com/images/use-cases/mes/flow-editor.webp',

    hero: {
        eyebrow: 'The AVEVA MES connector for every line and plant',
        heading: 'The AVEVA MES connector that works alongside',
        highlight: 'AVEVA Connect',
        intro: 'When AVEVA MES runs across several lines or plants, each site often feeds it differently. FlowFuse brings them together into one tested set of integrations for every site. Our engineers build the first application with your team.',
        demoLinkLabel: 'See how it works',
    },

    video: {
        id: 'QJqg-CpOvGQ',
        title: 'AVEVA MES + FlowFuse',
        description: 'How FlowFuse works alongside AVEVA MES: the custom code at each site becomes one shared foundation connected to AVEVA MES. New applications no longer start from zero and nothing is ripped out.',
        poster: '/images/integrations/aveva-mes/aveva-mes-flowfuse-poster.webp',
        uploadDate: '2026-12-28',
    },

    together: {
        heading: 'AVEVA MES and FlowFuse are',
        highlight: 'better\u00a0together',
        intro: 'AVEVA MES is only as accurate as the data that reaches it. AVEVA System Platform brings in the machines it is connected to. Machines outside it often get read by hand, and every plant ends up wired a little differently. FlowFuse brings that data in the same way at every site without tearing anything out.',
        rows: [
            {
                area: 'Machine data',
                alone: 'The machines AVEVA System Platform is connected to',
                together: 'Every PLC on the line, older machines included, [feeding AVEVA MES as it runs](/integrations/)',
            },
            {
                area: 'Business systems',
                alone: 'Orders and results moved by AVEVA Enterprise Integration or custom code',
                together: 'Orders in from the ERP before the shift, results [back out as they happen](/use-cases/it-ot-middleware/)',
            },
            {
                area: 'Every plant',
                alone: 'Each site integrated its own way',
                together: 'One tested set of flows [pushed to every plant](/use-cases/remote-device-management/), with rollback',
            },
            {
                area: 'AI',
                alone: 'AI only sees what reaches the MES',
                together: '[Agents](/ai/) that build and run the integrations behind AVEVA MES, with your approval',
            },
        ],
        footnote: 'AVEVA MES capabilities vary by version, licensed features and how it was implemented at your plant.',
        cta: 'See how your sites feed AVEVA MES today, and what it takes to make them match.',
    },

    connects: {
        heading: 'Everything the AVEVA MES connector reaches beyond',
        highlight: 'AVEVA Connect',
        intro: 'FlowFuse runs next to your machines all the time. It reads the line, cleans and labels the data the same way at every site, and keeps AVEVA MES and your business systems in step.',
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
                title: 'Into AVEVA',
                description: 'Data arrives through the interfaces AVEVA documents, so your MES team keeps control of the model.',
                items: ['AVEVA MES Web API', 'AVEVA System Platform', 'AVEVA Enterprise Integration', 'AVEVA PI System', 'OPC UA and MQTT', 'Files and FTP'],
            },
        ],
    },

    applications: {
        heading: 'What FlowFuse adds to',
        highlight: 'AVEVA MES',
        intro: 'Our forward-deployed engineers build the first application with your team on one line, so it fits how your plant runs, then help you roll it out to every plant. You start seeing a return with that first line.',
        items: [
            {
                title: 'Give AVEVA MES live machine data',
                description: 'FlowFuse reads every PLC and machine on the line, older ones included, and sends counts, states and alarms to AVEVA MES as they happen. Operators no longer have to type counts in by hand, and the MES tracks what the line made.',
                image: { src: '/images/use-cases/mes/flow-editor.webp', alt: 'A FlowFuse flow reading PLC and Modbus data and publishing it to production topics', width: 1284, height: 846 },
                variant: 'indigo',
                link: { to: '/integrations/', label: 'Browse integrations' },
            },
            {
                title: 'Connect AVEVA MES to your ERP',
                description: 'Production orders reach AVEVA MES before the shift starts, and what the line made, scrapped and checked goes back out as it happens. FlowFuse maps the fields, retries failed sends and keeps a record of every exchange.',
                exchange: {
                    label: 'Diagram: production orders flow from your ERP through FlowFuse into AVEVA MES, and good count, scrap and quality results flow from AVEVA MES back through FlowFuse to your ERP. FlowFuse maps the fields, retries failed sends and records every exchange.',
                    left: { icon: 'i-heroicons-building-office-2', title: 'Your ERP', subtitle: 'SAP, Oracle, Dynamics' },
                    right: { logo: AVEVA_LOGO, title: 'MES' },
                    middle: ['Maps the fields', 'Retries failed sends', 'Records every exchange'],
                    forward: 'Production orders',
                    back: 'Good count, scrap, quality results',
                },
                variant: 'indigo',
                link: { to: '/use-cases/mes/', label: 'See how FlowFuse works alongside your MES' },
            },
            {
                title: 'Roll it out to every plant',
                description: 'Build the AVEVA MES integration once, test it, then push the same version to every plant through a [DevOps pipeline](/docs/user/devops-pipelines/). Each plant runs the same flows instead of its own one-off project, and a bad change rolls back with a [snapshot](/docs/user/snapshots/).',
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
        heading: 'AI agents for AVEVA MES that',
        highlight: 'do the work',
        tail: '',
        items: [
            {
                icon: 'i-heroicons-sparkles',
                title: 'AI builds the flows for you',
                description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what AVEVA MES needs, such as the filler\'s good count every minute. It builds the flow and waits for your team\'s approval before it goes live.',
            },
            {
                icon: 'i-heroicons-chat-bubble-left-right',
                title: 'Bring the agent you already use',
                description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model. Agents reach only the teams you allow, and every action they take is logged.',
            },
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Agents that work with live line data',
                description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer why Line 2 slowed down from the same data AVEVA MES sees.',
            },
        ],
    },

    steps: {
        eyebrow: 'How it works',
        heading: 'From one line to every plant',
        highlight: 'in four steps',
        items: [
            { title: 'You pick one line', description: 'Tell us which line and what AVEVA MES is missing there today.' },
            { title: 'We connect the machines', description: 'FlowFuse runs on a gateway or server you own and reads the PLCs on that line.' },
            { title: 'We connect AVEVA MES', description: 'We map the data to the interfaces AVEVA MES already has, with your MES team.' },
            { title: 'Roll out to every plant', description: 'The tested flows go to every site through a DevOps pipeline.' },
        ],
        cta: 'Our engineers set this up with your team and build the first application on it.',
    },

    faq: [
        {
            question: 'What is AVEVA Connect?',
            answer: 'AVEVA Connect, now branded CONNECT, is AVEVA\'s cloud-based industrial intelligence platform. FlowFuse works alongside it and runs on hardware you own. It connects AVEVA MES to every PLC on the line, your ERP and the other systems in the plant, all managed from one place.',
        },
        {
            question: 'Does FlowFuse replace AVEVA MES?',
            answer: 'No, nothing is torn out. AVEVA MES stays your MES, and FlowFuse connects it to the machines and systems it doesn\'t reach on its own, with AI agents that work with them. Every connection adds to the value of the AVEVA MES you already have.',
        },
        {
            question: 'How does FlowFuse connect to AVEVA MES?',
            answer: 'Through the interfaces AVEVA documents, such as the AVEVA MES Web API, or OPC UA and MQTT through AVEVA System Platform. FlowFuse can also write to the AVEVA PI System through the PI Web API. Which interfaces fit depends on your version and how it was implemented, so our engineers agree the approach with your MES team on the first line.',
        },
        {
            question: 'Which machines can FlowFuse read?',
            answer: 'Siemens S7, Allen-Bradley, Modbus, OPC UA and MQTT devices, and older machines through serial and digital I/O. Node-RED has thousands of [integrations](/integrations/), so machines from different vendors and decades feed AVEVA MES the same way.',
        },
        {
            question: 'Do we need AVEVA to set this up?',
            answer: 'No. FlowFuse is independent of AVEVA and uses the interfaces AVEVA MES already has, so it doesn\'t change your MES configuration or support. Our engineers work with your MES team and your AVEVA partner if you have one.',
        },
        {
            question: 'How do AI agents work with AVEVA MES data?',
            answer: '[FlowFuse Expert](/ai/) builds and changes the flows that feed AVEVA MES, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
        },
        {
            question: 'Where does our production data go?',
            answer: 'Flows on your own gateways and servers run on your network, so machine data goes only where those flows send it, such as AVEVA MES or your own database. FlowFuse Cloud keeps your flows and settings in the EU, and your devices reach it through outbound connections. You can also [host FlowFuse yourself](/docs/install/). Our [security statement](/platform/security/) has the details.',
        },
        {
            question: 'How do we get started?',
            answer: '[Book a demo](/book-demo/) and tell us about one line. Our engineers work with your team to find the machine data and systems AVEVA MES isn\'t getting yet, build the first application with you, then help you roll it out to every plant.',
        },
    ],

    closing: {
        heading: 'Get the full value of AVEVA MES',
        description: 'Book a demo and tell us about one line. One of our engineers will show you the data and systems AVEVA MES isn\'t getting yet, and build the first connection with you.',
    },

    trademarks: 'AVEVA, AVEVA MES and PI System are trademarks of AVEVA Group Limited or its subsidiaries. FlowFuse is not affiliated with or endorsed by AVEVA.',
}

export default page
