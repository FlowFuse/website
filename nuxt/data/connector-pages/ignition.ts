import type { ConnectorPageContent } from '../../types/connector-page'

// Ignition + FlowFuse. FlowFuse has no partnership with Inductive Automation, so the page says
// "works alongside" and ends with a trademark line. Ignition is a SCADA, not an MES, so the page
// follows /use-cases/scada/: Ignition keeps the HMI, alarms and control, and FlowFuse takes its
// data to the systems beyond the Gateway.
//
// SEO: target keyword "Ignition module" (Ignition's own word for an add-on).
// It appears in the URL, title, H1, the "Everything…" H2, breadcrumb, the FAQ heading and the first FAQ.
// The H1 leads with the product name plus "connector" and says FlowFuse works alongside the keyword product.
// The eyebrow says "Works alongside" because FlowFuse is not a partner of the vendor.
// FlowFuse is not an Ignition module: the copy extends the customer's system past it and never claims to be it.
//
// The hero video is "Ignition + FlowFuse" on FlowFuse's YouTube channel. Its title, description
// and date go into the VideoObject structured data, so keep them true to the video.

const IGNITION_LOGO = { src: '/images/scada-logos/inductive-automation-ignition-logo.svg', alt: 'Inductive Automation Ignition', width: 222, height: 94, class: 'h-9' }

const page: ConnectorPageContent = {
    path: '/integrations/ignition-module/',
    name: 'Ignition',
    shortName: 'Ignition',
    breadcrumb: 'Ignition Modules',
    logo: IGNITION_LOGO,

    metaTitle: 'Beyond Ignition Modules: Ignition to MES, ERP and Cloud | FlowFuse',
    metaDescription: 'Take Ignition beyond Ignition modules. FlowFuse connects it to your MES, ERP, cloud and devices it has no driver for, on hardware you own.',
    ogImage: 'https://flowfuse.com/images/use-cases/scada/scada-hero.webp',

    hero: {
        eyebrow: 'Works alongside Ignition',
        heading: 'The Ignition connector that works alongside',
        highlight: 'Ignition modules',
        intro: 'FlowFuse sends Ignition\'s tags, history and alarms to your MES, ERP and the cloud as they happen. Our engineers build the first application with your team.',
        demoLinkLabel: 'See how it works',
    },

    video: {
        id: 'YmdK0V6kPvI',
        title: 'Ignition + FlowFuse',
        description: 'How FlowFuse works alongside Ignition: it takes the tags, history and alarms Ignition already collects and sends them to your MES, your ERP or the cloud as they happen. Nothing is ripped out.',
        poster: '/images/integrations/ignition/ignition-flowfuse-poster.webp',
        uploadDate: '2026-12-28',
    },

    together: {
        heading: 'Ignition and FlowFuse are',
        highlight: 'better\u00a0together',
        intro: 'Ignition sees the process, but the rest of the business needs that data too. Reports get exported by hand, each new system becomes a scripting project and requests for plant data wait in the controls backlog. FlowFuse gets that data to them while Ignition keeps running the process.',
        rows: [
            {
                area: 'Business systems',
                alone: 'Data moved to MES, ERP and the cloud by scripts and Ignition modules',
                together: 'Tags, history and alarms [sent where they\'re needed](/use-cases/it-ot-middleware/), with retries and a record of every exchange',
            },
            {
                area: 'Devices',
                alone: 'Equipment without a driver waits for a module or a script',
                together: 'Devices Ignition can\'t reach [read directly](/integrations/) and passed back to it',
            },
            {
                area: 'Every plant',
                alone: 'Each Gateway configured on its own',
                together: 'One tested set of flows [pushed to every plant](/use-cases/remote-device-management/), including sites without Ignition',
            },
            {
                area: 'AI',
                alone: 'Scripts written by hand in the Designer',
                together: '[Agents](/ai/) that build and run the integrations around Ignition, with your approval',
            },
        ],
        footnote: 'Ignition capabilities vary by version, installed modules and how your Gateways are set up.',
        cta: 'See which Ignition data isn\'t reaching your other systems yet, and what it takes to connect it.',
    },

    connects: {
        heading: 'Everything the Ignition connector reaches beyond',
        highlight: 'Ignition modules',
        intro: 'FlowFuse runs next to your Gateways all the time. It reads what Ignition already collects and the devices Ignition has no driver for, then sends both to your business systems and the cloud.',
        groups: [
            {
                icon: 'i-heroicons-squares-2x2',
                title: 'From Ignition',
                description: 'Read tags, history and alarms through the interfaces your Gateways already expose, instead of polling the same PLCs twice.',
                items: ['OPC UA', 'MQTT and Sparkplug B', 'Tag historian databases', 'Alarm journal databases', 'REST endpoints', 'Files and FTP'],
            },
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Machines and devices',
                description: 'Read the equipment that sits outside Ignition\'s own drivers and pass the data back to Ignition.',
                items: ['Beckhoff TwinCAT (ADS)', 'CAN bus', 'MTConnect', 'LoRaWAN sensors', 'IP cameras (RTSP)'],
            },
            {
                icon: 'i-heroicons-building-office-2',
                title: 'Business systems and cloud',
                description: 'Send plant data to your business systems and the cloud as it happens.',
                items: ['Your MES', 'Your CMMS', 'SAP, Oracle and Microsoft Dynamics', 'SQL Server, PostgreSQL and MySQL', 'AWS, Azure and Google Cloud', 'REST and SOAP APIs', 'Email, SMS and Microsoft Teams'],
            },
        ],
    },

    applications: {
        heading: 'What FlowFuse adds to',
        highlight: 'Ignition',
        intro: 'Our forward-deployed engineers build the first application with your team, so it fits how your plant runs, then help you roll it out to every plant. You start seeing a return with that first application.',
        items: [
            {
                title: 'Get Ignition data to your MES, ERP and cloud',
                description: 'Tag values, history and alarms leave Ignition as they happen and arrive in the format each system expects. Orders and setpoints come back the other way only when your team approves the write-back. FlowFuse maps the fields, retries failed sends and keeps a record of every exchange.',
                // Drawn rather than a picture: no existing image shows Ignition and business systems together.
                exchange: {
                    label: 'Diagram: tag values, history and alarms flow from Ignition through FlowFuse to your MES, ERP and cloud, and approved orders and setpoints flow back through FlowFuse to Ignition. FlowFuse maps the fields, retries failed sends and records every exchange.',
                    left: { logo: IGNITION_LOGO, title: 'Ignition', subtitle: 'SCADA' },
                    right: { icon: 'i-heroicons-building-office-2', title: 'Your systems', subtitle: 'MES, ERP, cloud' },
                    middle: ['Maps the fields', 'Retries failed sends', 'Records every exchange'],
                    forward: 'Tag values, history, alarms',
                    back: 'Approved orders and setpoints',
                },
                variant: 'indigo',
                link: { to: '/use-cases/scada/', label: 'See how FlowFuse works alongside your SCADA' },
            },
            {
                title: 'Send alarms to Teams and open the work order',
                description: 'FlowFuse subscribes to Ignition alarm events. Each high-priority alarm is posted to the Microsoft Teams channel your maintenance team already uses and opens a work order in your CMMS with the alarm details attached. When a technician acknowledges it in Teams, the acknowledgement goes back to Ignition and onto the work order.',
                image: { src: '/images/integrations/ignition/ignition-alarm-teams-work-order.webp', alt: 'A FlowFuse flow in two parts. The first takes Ignition alarms, keeps the high-priority ones, posts each to a Microsoft Teams channel and creates a work order in the CMMS. The second runs when someone presses Acknowledge in Teams: it acknowledges the alarm in Ignition, notes it on the work order and confirms in Teams', width: 1600, height: 1075 },
                variant: 'red',
                link: { to: '/teams/maintenance-reliability/', label: 'See how warnings become work orders' },
            },
            {
                title: 'Roll it out to every plant',
                description: 'Build the Ignition integration once, test it, then push the same version to every plant through a [DevOps pipeline](/docs/user/devops-pipelines/). That includes plants that don\'t run Ignition. Each plant runs the same flows instead of its own one-off project, and a bad change rolls back with a [snapshot](/docs/user/snapshots/).',
                image: { src: '/images/teams/pipelines-plants.webp', alt: 'FlowFuse DevOps pipeline pushing Development to Staging, then Staging to Production, where every device in the America group moves to the new snapshot', width: 1600, height: 1077 },
                variant: 'indigo',
                link: { to: '/use-cases/remote-device-management/', label: 'Learn about remote device management' },
            },
        ],
    },

    proof: {
        eyebrow: 'From our customers',
        heading: 'What Ignition and SCADA teams say about',
        highlight: 'FlowFuse',
        quotes: [
            {
                text: 'Ignition has gaps when it comes to connectivity and alerting. FlowFuse is a great solution here because we built alarm escalations and nothing fails silent anymore',
                role: 'OT manager',
                company: 'Global energy company',
            },
            {
                text: 'With decades of SCADA data and more sensor data arriving every year, we need certainty in how we handle it. FlowFuse gives us that.',
                role: 'Simon Madsen, Project Manager',
                company: 'Energinet',
                link: { to: '/customer-stories/asset-condition-monitoring-power-grid/', label: 'Read the Energinet story' },
            },
        ],
    },

    agents: {
        heading: 'AI agents for Ignition that',
        highlight: 'do the work',
        tail: '',
        items: [
            {
                icon: 'i-heroicons-sparkles',
                title: 'AI builds the flows for you',
                description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what you need from Ignition, such as Line 3\'s downtime events sent to the MES as they happen. It builds the flow and waits for your team\'s approval before it goes live.',
            },
            {
                icon: 'i-heroicons-chat-bubble-left-right',
                title: 'Bring the agent you already use',
                description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model. Agents reach only the teams you allow, and every action they take is logged.',
            },
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Agents that work with live plant data',
                description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer why Line 2 alarmed overnight from the same data Ignition sees.',
            },
        ],
    },

    steps: {
        eyebrow: 'How it works',
        heading: 'Your first Ignition project',
        highlight: 'in four steps',
        items: [
            { title: 'You pick one use case', description: 'Tell us which Ignition data another system needs or which device Ignition can\'t reach.' },
            { title: 'We connect to Ignition', description: 'FlowFuse runs on a server you own and reads from your Gateway. It starts read-only and we set it up with your controls team.' },
            { title: 'We connect the systems around it', description: 'We send the data to your MES, ERP or cloud and add write-back only when your team approves it.' },
            { title: 'Roll out to every plant', description: 'The tested flows go to every site through a DevOps pipeline, including sites that don\'t run Ignition.' },
        ],
        cta: 'Our engineers set this up with your team and build the first application on it.',
    },

    faq: [
        {
            question: 'What is an Ignition module?',
            answer: 'An Ignition module is an add-on installed on an Ignition Gateway to give it a new capability, such as a device driver or MQTT. FlowFuse is not a module. It runs on its own hardware next to your Gateways and uses the interfaces they already have. It connects Ignition to your MES, your ERP, the cloud and the devices Ignition has no driver for, all managed from one place.',
        },
        {
            question: 'Does FlowFuse replace Ignition?',
            answer: 'No, nothing is torn out. Ignition keeps the HMI, the alarms and control, and FlowFuse connects it to the systems and devices it doesn\'t reach on its own, with AI agents that work with them. If you later want to move some of that work off Ignition, we\'ll plan it with you at your pace.',
        },
        {
            question: 'How does FlowFuse connect to Ignition?',
            answer: 'Through the interfaces your Gateways already have, such as Ignition\'s [OPC UA](/integrations/opcua/) server, [MQTT and Sparkplug B](/blog/2024/08/using-mqtt-sparkplugb-with-node-red/), the SQL databases Ignition logs history and alarms to, and REST endpoints. Which ones fit depends on your Ignition version and modules, so our engineers agree the approach with your controls team on the first use case.',
        },
        {
            question: 'What should we build in Ignition, and what in FlowFuse?',
            answer: 'Keep HMI screens, alarms and supervisory control in Ignition, where your controls team already manages them. Build in FlowFuse when the work crosses into IT or the cloud, needs a device Ignition can\'t reach, runs the same way across many sites or uses AI.',
        },
        {
            question: 'Will this affect our Gateways or the process?',
            answer: 'No. A first application only reads data and Ignition keeps running the process. FlowFuse subscribes to data Ignition already publishes, so the PLCs aren\'t polled a second time. Write-back is added only when your team approves it.',
        },
        {
            question: 'Do we need Inductive Automation or our integrator to set this up?',
            answer: 'No. FlowFuse is independent of Inductive Automation and uses the interfaces Ignition already has, so it doesn\'t change your Gateway configuration or support. Our engineers work with your controls team and your Ignition integrator if you have one.',
        },
        {
            question: 'How do AI agents work with Ignition data?',
            answer: '[FlowFuse Expert](/ai/) builds and changes the flows that read from Ignition, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
        },
        {
            question: 'Where does our production data go?',
            answer: 'Flows on your own gateways and servers run on your network, so plant data goes only where those flows send it, such as your MES or your own database. FlowFuse Cloud keeps your flows and settings in the EU, and your devices reach it through outbound connections. You can also [host FlowFuse yourself](/docs/install/). Our [security statement](/platform/security/) has the details.',
        },
        {
            question: 'How do we get started?',
            answer: '[Book a demo](/book-demo/) and tell us about one use case. Our engineers work with your team to find the Ignition data your other systems aren\'t getting yet, build the first application with you, then help you roll it out to every plant.',
        },
    ],

    closing: {
        heading: 'Get more from Ignition',
        description: 'Book a demo and tell us about one use case. One of our engineers will show you which Ignition data isn\'t reaching your other systems yet, and build the first connection with you.',
    },

    trademarks: 'Ignition and Inductive Automation are trademarks of Inductive Automation, LLC. FlowFuse is not affiliated with or endorsed by Inductive Automation.',
}

export default page
