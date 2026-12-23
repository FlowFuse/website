import type { ConnectorPageContent } from '../../types/connector-page'

// Tulip + FlowFuse. Tulip is a partner: FlowFuse runs on Tulip's own Edge devices and Tulip
// documents the setup, so this page is "Tulip native" rather than "works alongside", carries the
// Edge device walkthrough, and has no trademark disclaimer.
// Respect the partner: the gap is always data or work Tulip was never meant to own.
//
// Both videos are on FlowFuse's YouTube channel. The player only loads on click.
//  - Hero: the MES intro.
//  - How it works: the Tulip Edge IO / Edge MC -> FlowFuse walkthrough (music, no voice).

const TULIP_LOGO = { src: '/images/mes-logos/tulip-logo.svg', alt: 'Tulip', width: 126, height: 40, class: 'h-6' }

const page: ConnectorPageContent = {
    path: '/integrations/tulip-connector/',
    name: 'Tulip',
    shortName: 'Tulip',
    logo: TULIP_LOGO,

    metaTitle: 'Tulip Connector for Machines, ERP and Edge Devices | FlowFuse',
    metaDescription: 'The Tulip connector for every PLC, your ERP and every Tulip Edge device. FlowFuse goes beyond Tulip\'s built-in connectors and runs on devices you own.',
    ogImage: 'https://flowfuse.com/images/integrations/tulip/tulip-edge-fleet.webp',

    hero: {
        eyebrow: 'FlowFuse is Tulip native',
        heading: 'The Tulip connector behind',
        highlight: 'your apps and agents',
        intro: 'Your Tulip apps and agents are only as good as the data behind them. FlowFuse brings in that data from every machine and business system, and manages every Tulip Edge device from one place. It runs on hardware you already own, and our engineers build the first application with your team.',
        demoLinkLabel: 'See the Tulip connector in action',
    },

    video: {
        id: 'oQKx0rKMU2o',
        title: 'Get more from your MES without replacing it',
        description: 'How FlowFuse works alongside an MES such as Tulip: engineers build the first application with your team and connect it to the machines and systems around it.',
        poster: '/images/integrations/tulip/flowfuse-mes-intro-poster.webp',
        uploadDate: '2026-12-09',
    },

    together: {
        heading: 'Your plant doesn\'t need fewer systems. It needs Tulip and the rest to work',
        highlight: 'better together',
        intro: 'Tulip apps can only show operators the data that reaches them. Tulip\'s built-in connectors cover APIs and databases one app at a time. Without FlowFuse, machines go unread, orders get re-keyed and Edge devices are changed one at a time. FlowFuse closes that gap without tearing anything out.',
        rows: [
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
        ],
        footnote: 'Tulip capabilities vary by plan, device and Tulip OS version.',
        cta: 'See what your Tulip apps are missing, and what it takes to connect them.',
    },

    // What FlowFuse connects on each side of Tulip. Node-RED has maintained nodes for each of
    // these; keep the list to things a FlowFuse engineer would set up on a first project.
    connects: {
        heading: 'Everything the Tulip connector',
        highlight: 'reaches',
        intro: 'Tulip\'s built-in connectors call an API or a database when an app asks. FlowFuse runs next to your machines all the time: it reads the line, cleans and labels the data, and keeps Tulip and your business systems in step.',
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
                title: 'Inside Tulip',
                description: 'Data arrives in the shape your apps already use, on the devices you already have.',
                items: ['Machine attributes', 'Tulip Tables', 'Tulip APIs', 'Tulip Edge IO', 'Tulip Edge MC', 'Tulip\'s Node-RED nodes'],
            },
        ],
    },

    applications: {
        heading: 'What FlowFuse adds to',
        highlight: 'every Tulip app',
        intro: 'Our forward-deployed engineers build the first application with your team on one line, so it fits how your plant runs, then help you roll it out to every plant. The return starts with that first connection, not at the end of a migration.',
        items: [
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
                // Drawn rather than a picture: no existing image shows ERP and Tulip together,
                // and markup stays sharp at any width.
                exchange: {
                    label: 'Diagram: production orders flow from your ERP through FlowFuse into Tulip, and good count, scrap and quality results flow from Tulip back through FlowFuse to your ERP. FlowFuse maps the fields, retries failed sends and records every exchange.',
                    left: { icon: 'i-heroicons-building-office-2', title: 'Your ERP', subtitle: 'SAP, Oracle, Dynamics' },
                    right: { logo: TULIP_LOGO, title: 'Operator apps' },
                    middle: ['Maps the fields', 'Retries failed sends', 'Records every exchange'],
                    forward: 'Production orders',
                    back: 'Good count, scrap, quality results',
                },
                variant: 'indigo',
                link: { to: '/use-cases/mes/', label: 'See how FlowFuse works alongside your MES' },
            },
        ],
    },

    agents: {
        heading: 'Agents for Tulip that',
        highlight: 'do the work',
        tail: ', with your approval.',
        items: [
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
        ],
    },

    steps: {
        anchor: 'demo',
        eyebrow: 'See it on a Tulip Edge device',
        heading: 'Set up the Tulip connector on an Edge IO or Edge MC',
        highlight: 'in four steps',
        video: {
            id: 'At2U-BGB8y8',
            title: 'How to connect a Tulip Edge IO or Edge MC to FlowFuse',
            description: 'Set up the FlowFuse Tulip connector on a Tulip Edge device: add a Remote Instance, switch on the FlowFuse module in the device portal, and send machine data to Tulip.',
            poster: '/images/integrations/tulip/tulip-edge-devices-flowfuse-poster.webp',
            uploadDate: '2026-12-09',
        },
        items: [
            { title: 'Add the device in FlowFuse', description: 'Create a Remote Instance and copy its configuration.' },
            { title: 'Open the device from Tulip', description: 'Go to Shop Floor, then Edge Devices, and log in to the device portal.' },
            { title: 'Turn on FlowFuse and paste the configuration', description: 'In Configure drivers, switch on the FlowFuse module, paste and save.' },
            { title: 'Send machine data to Tulip', description: 'Open the device\'s Node-RED editor in FlowFuse, add Tulip\'s node and deploy.' },
        ],
        note: {
            text: 'Tulip documents the same setup in its knowledge base:',
            link: { href: 'https://support.tulip.co/docs/edge-devices-and-flowfuse', label: 'Edge Devices and FlowFuse' },
        },
        cta: 'Our engineers set this up with your team and build the first application on it.',
    },

    faq: [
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
    ],

    closing: {
        heading: 'Get the full value of Tulip.',
        description: 'Book a demo and tell us about one line. One of our engineers will show you the data and systems your Tulip apps aren\'t getting yet, and build the first connection with you.',
    },
}

export default page
