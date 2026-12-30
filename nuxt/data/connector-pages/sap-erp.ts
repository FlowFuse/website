import type { ConnectorPageContent } from '../../types/connector-page'

// TODO: the hero shows the MES intro from /integrations/tulip-connector/ until the SAP video is
// recorded. Keep the real title and date in `video`: they go into the VideoObject structured
// data, which has to describe the video actually embedded.

// SEO: target keyword "SAP connector", already in the title and H1. Also in the URL, meta
// description and first FAQ.

const SAP_LOGO = { src: '/images/mes-logos/sap-logo.svg', alt: 'SAP', width: 412, height: 204, class: 'h-8' }

const page: ConnectorPageContent = {
    path: '/integrations/sap-connector/',
    name: 'SAP ERP',
    shortName: 'SAP',
    logo: SAP_LOGO,

    metaTitle: 'SAP Connector for the Shop Floor: S/4HANA and ECC | FlowFuse',
    metaDescription: 'The SAP connector for the shop floor: connect SAP S/4HANA or ECC to every machine. Orders go down to the line and confirmations come back as they happen. Runs on hardware you own.',
    ogImage: 'https://flowfuse.com/images/teams/manufacturing-all-plants-dashboard.webp',

    hero: {
        eyebrow: 'Works alongside SAP S/4HANA and ECC',
        heading: 'The SAP connector between',
        highlight: 'the shop floor and the top floor',
        intro: 'SAP plans every order, but it only knows what happened on the line when someone tells it. FlowFuse sends orders down to the machines and posts confirmations, scrap and downtime back to SAP as they happen. Our engineers build the first application with your team.',
        demoLinkLabel: 'See how it works',
    },

    video: {
        id: 'D6yU1zJJAuc',
        title: 'Get more from your MES without replacing it',
        description: 'How FlowFuse works alongside the systems a plant already runs: engineers build the first application with your team and connect it to the machines and systems around it.',
        poster: '/images/integrations/sap-erp/sap-erp-flowfuse-poster.webp',
        uploadDate: '2026-12-09',
    },

    together: {
        heading: 'Your plant doesn\'t need fewer systems. It needs SAP and the shop floor to work',
        highlight: 'better together',
        intro: 'SAP is only as accurate as what the plant reports. In many plants confirmations still get typed in at the end of the shift, orders get re-keyed into machines and each plant\'s integration is custom code a few specialists understand. FlowFuse closes that gap without tearing anything out.',
        rows: [
            {
                area: 'Confirmations',
                alone: 'Typed in at the end of the shift or not at all',
                together: 'Posted from machine counts [as each order runs](/use-cases/it-ot-middleware/)',
            },
            {
                area: 'Orders on the line',
                alone: 'Printed or re-keyed into each machine',
                together: 'Sent to the machine and the operator screen before the shift starts',
            },
            {
                area: 'Integration',
                alone: 'Add-on SAP products or custom code, owned by a few specialists',
                together: '[Low-code flows](/node-red/) your plant engineers can read and change, versioned and [rolled out to every plant](/use-cases/remote-device-management/)',
            },
            {
                area: 'AI',
                alone: 'Plan in SAP, actuals on the line',
                together: '[Agents](/ai/) that work with plan and actuals together, with your approval',
            },
        ],
        footnote: 'Available SAP interfaces vary by release, modules and how SAP was implemented at your company.',
        cta: 'See what SAP is missing from your plants, and what it takes to connect them.',
    },

    connects: {
        heading: 'Everything the SAP connector',
        highlight: 'reaches',
        intro: 'FlowFuse runs next to your machines all the time. It reads the line and turns counts and states into the records SAP expects. It sends to SAP only when something happens and doesn\'t stream everything.',
        groups: [
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Machines and PLCs',
                description: 'Read counts, states and alarms from the equipment on the line, older machines included.',
                items: ['Siemens S7', 'Allen-Bradley (EtherNet/IP)', 'Modbus TCP and RTU', 'OPC UA', 'MQTT', 'Serial and digital I/O'],
            },
            {
                icon: 'i-heroicons-building-office',
                title: 'Plant systems',
                description: 'Pick up what the line already records in the systems it uses today.',
                items: ['Your MES', 'SCADA and historians', 'Quality and test stations', 'Scales, scanners and label printers', 'SQL databases', 'Spreadsheets and CSV files'],
            },
            {
                icon: 'i-heroicons-building-office-2',
                title: 'Into SAP',
                description: 'Data arrives through SAP\'s standard interfaces, so your SAP team keeps control of what gets posted.',
                items: ['OData APIs (S/4HANA)', 'IDocs', 'SOAP web services', 'SAP Integration Suite', 'SAP S/4HANA and ECC', 'Files and FTP'],
            },
        ],
    },

    applications: {
        heading: 'What FlowFuse adds to',
        highlight: 'SAP',
        intro: 'Our forward-deployed engineers build the first application with your team on one line, so it fits how your plant runs, then help you roll it out to every plant. You start seeing a return with that first line.',
        items: [
            {
                title: 'Connect SAP to the line',
                description: 'Production orders reach the machine and the operator before the shift starts, and good count, scrap and downtime go back to SAP as each order runs. FlowFuse maps the fields, retries failed postings and keeps a record of every exchange. Walter Tools [sends SAP order data straight to its machines](/customer-stories/multi-plant-machine-data-collection/) this way.',
                // Drawn rather than a picture: no existing image shows SAP and the line together.
                exchange: {
                    label: 'Diagram: good count, scrap and downtime flow from machines and plant systems through FlowFuse into SAP, and production orders and materials flow from SAP back through FlowFuse to the line. FlowFuse maps the fields, retries failed postings and records every exchange.',
                    left: { icon: 'i-heroicons-cpu-chip', title: 'The line', subtitle: 'PLCs, MES, scanners' },
                    right: { logo: SAP_LOGO, title: 'S/4HANA or ECC' },
                    middle: ['Maps the fields', 'Retries failed postings', 'Records every exchange'],
                    forward: 'Good count, scrap, downtime',
                    back: 'Production orders, materials',
                },
                variant: 'indigo',
                link: { to: '/use-cases/it-ot-middleware/', label: 'Learn about IT/OT middleware' },
            },
            {
                title: 'See plan against actual in every plant',
                description: 'With orders from SAP and counts from the machines in one place, every plant sees how it\'s doing against the plan during the shift, not in next week\'s report. Build the dashboards in [FlowFuse Dashboard](/platform/dashboard/) or send the data to the reporting tools you already use.',
                image: { src: '/images/teams/manufacturing-all-plants-dashboard.webp', alt: 'FlowFuse Dashboard comparing five plants: company OEE, availability, performance and quality gauges, a seven-day OEE trend per plant against the 85% target, and a table of each plant\'s figures', width: 1600, height: 1075 },
                variant: 'indigo',
                link: { to: '/platform/dashboard/', label: 'Learn about FlowFuse Dashboard' },
            },
            {
                title: 'Roll it out to every plant',
                description: 'Build the SAP integration once, test it, then push the same version to every plant through a [DevOps pipeline](/docs/user/devops-pipelines/). Each plant runs the same flows instead of its own one-off project, and a bad change rolls back with a [snapshot](/docs/user/snapshots/).',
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
        heading: 'Agents for SAP that',
        highlight: 'do the work',
        tail: ', with your approval.',
        items: [
            {
                icon: 'i-heroicons-sparkles',
                title: 'AI builds the flows for you',
                description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what SAP needs, such as a confirmation for every finished order on Line 2. It builds the flow and waits for your team\'s approval before it goes live.',
            },
            {
                icon: 'i-heroicons-chat-bubble-left-right',
                title: 'Bring the agent you already use',
                description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model. Agents reach only the teams you allow, and every action they take is logged.',
            },
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Agents that work with live line data',
                description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer which orders are behind plan and why from the same data SAP sees.',
            },
        ],
    },

    steps: {
        eyebrow: 'How it works',
        heading: 'Connect SAP to the shop floor',
        highlight: 'in four steps',
        items: [
            { title: 'Pick one line', description: 'Tell us which line and what SAP is missing there today.' },
            { title: 'Connect the machines', description: 'Run FlowFuse on a gateway or server you own and read the PLCs on that line.' },
            { title: 'Connect SAP', description: 'Map the data to the interfaces SAP already has, with your SAP team.' },
            { title: 'Roll out to every plant', description: 'Push the tested flows to every site through a DevOps pipeline.' },
        ],
        cta: 'Our engineers set this up with your team and build the first application on it.',
    },

    faq: [
        {
            question: 'What is an SAP connector?',
            answer: 'An SAP connector moves data between SAP and another system. Many link SAP to other software, such as .NET applications or Power BI. FlowFuse is an SAP connector for the shop floor. It sends production orders down to the line and posts confirmations, scrap and downtime back to SAP S/4HANA or ECC, all managed from one place.',
        },
        {
            question: 'Does FlowFuse replace SAP or our SAP integration?',
            answer: 'No, nothing is torn out. SAP stays your ERP, and any middleware your IT team already runs keeps running. FlowFuse covers the part between SAP and the machines, which those tools rarely reach. Every connection adds to the value of the SAP you already have.',
        },
        {
            question: 'How does FlowFuse connect to SAP?',
            answer: 'Through SAP\'s standard interfaces, such as OData APIs on S/4HANA, IDocs, SOAP web services or SAP Integration Suite. Which ones fit depends on your SAP release and what your SAP team allows, so our engineers agree the approach with them on the first line.',
        },
        {
            question: 'Who uses FlowFuse with SAP?',
            answer: 'Walter Tools, the cutting tool maker within Sandvik, runs machine data collection for five production units on FlowFuse. It feeds its MES and SAP, and sends SAP order data and CNC programs straight to its machines. [Read the Walter Tools story](/customer-stories/multi-plant-machine-data-collection/).',
        },
        {
            question: 'Do we need SAP to set this up?',
            answer: 'No. FlowFuse is independent of SAP and uses SAP\'s standard interfaces, so it doesn\'t change your SAP configuration or support. Our engineers work with your SAP team and your SAP partner if you have one.',
        },
        {
            question: 'How do AI agents work with SAP data?',
            answer: '[FlowFuse Expert](/ai/) builds and changes the flows that feed SAP, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
        },
        {
            question: 'Where does our production data go?',
            answer: 'Flows on your own gateways and servers run on your network, so machine data goes only where those flows send it, such as SAP or your own database. FlowFuse Cloud keeps your flows and settings in the EU, and your devices reach it through outbound connections. You can also [host FlowFuse yourself](/docs/install/). Our [security statement](/platform/security/) has the details.',
        },
        {
            question: 'How do we get started?',
            answer: '[Book a demo](/book-demo/) and tell us about one line. Our engineers work with your team to find the shop floor data SAP isn\'t getting yet, build the first application with you, then help you roll it out to every plant.',
        },
    ],

    closing: {
        heading: 'Get the full value of SAP.',
        description: 'Book a demo and tell us about one line. One of our engineers will show you the shop floor data SAP isn\'t getting yet, and build the first connection with you.',
    },

    trademarks: 'SAP, SAP S/4HANA and SAP ECC are the trademarks or registered trademarks of SAP SE or its affiliates in Germany and in other countries. FlowFuse is not affiliated with or endorsed by SAP.',
}

export default page
