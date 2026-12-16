import type { ConnectorPageContent } from '../../types/connector-page'

// SAP Digital Manufacturing + FlowFuse. FlowFuse has no partnership with SAP, so the page says
// "works alongside" and ends with a trademark line.
//
// SEO: target keyword "SAP Production Connector" (SAP's shop floor connector for Digital
// Manufacturing).
// It appears in the URL, title, H1 ("Take ... beyond the SAP Production Connector"), breadcrumb, one H2 and the first FAQ.
// FlowFuse is not the SAP Production Connector: the copy extends the customer's system past it and never claims to be it.
//
// TODO: the hero shows the MES intro from /integrations/tulip-connector/ until the SAP Digital
// Manufacturing video is recorded. Keep the real title and date in `video`: they go into the
// VideoObject structured data, which has to describe the video actually embedded.

const SAP_LOGO = { src: '/images/mes-logos/sap-logo.svg', alt: 'SAP', width: 412, height: 204, class: 'h-8' }

const page: ConnectorPageContent = {
    path: '/integrations/sap-production-connector/',
    name: 'SAP Digital Manufacturing',
    shortName: 'SAP Digital Manufacturing',
    breadcrumb: 'SAP Production Connector',
    logo: SAP_LOGO,

    metaTitle: 'Beyond SAP Production Connector: SAP DM to Every Machine | FlowFuse',
    metaDescription: 'Take SAP Digital Manufacturing beyond the SAP Production Connector. FlowFuse connects it to every PLC and non-SAP system in your plant, on hardware you own.',
    ogImage: 'https://flowfuse.com/images/use-cases/mes/flow-editor.webp',

    hero: {
        eyebrow: 'Works alongside SAP Digital Manufacturing',
        heading: 'Take SAP beyond the SAP Production Connector, to',
        highlight: 'the whole shop floor',
        intro: 'SAP Digital Manufacturing ties the shop floor to SAP. FlowFuse brings in what sits outside SAP: counts, states and alarms from every machine, older ones included, and the quality, test and labeling systems around them. It runs on hardware you already own, and our engineers build the first application with your team.',
        demoLinkLabel: 'See how it works',
    },

    video: {
        id: 'oQKx0rKMU2o',
        title: 'Get more from your MES without replacing it',
        description: 'How FlowFuse works alongside the systems a plant already runs: engineers build the first application with your team and connect it to the machines and systems around it.',
        poster: '/images/integrations/tulip/flowfuse-mes-intro-poster.webp',
        uploadDate: '2026-12-09',
    },

    together: {
        heading: 'Your plant doesn\'t need fewer systems. It needs SAP and the rest to work',
        highlight: 'better together',
        intro: 'SAP Digital Manufacturing can only record what reaches it. Older machines stay unconnected, non-SAP systems get bridged with custom code, and plant engineers wait on SAP specialists for small changes. FlowFuse closes that gap without tearing anything out.',
        rows: [
            {
                area: 'Machine data',
                alone: 'Machines connected one integration project at a time',
                together: 'Every PLC on the line, older machines included, [live in SAP](/integrations/)',
            },
            {
                area: 'Non-SAP systems',
                alone: 'Bridged with custom code, or re-keyed',
                together: 'Quality, test and labeling systems [in step with SAP](/use-cases/it-ot-middleware/), with retries and a record of every exchange',
            },
            {
                area: 'Changes',
                alone: 'Queued for SAP specialists',
                together: 'Made by plant engineers in [low-code flows](/node-red/), reviewed and versioned',
            },
            {
                area: 'AI',
                alone: 'Answers limited to what reached SAP',
                together: '[Agents](/ai/) that build and run the integrations behind SAP, with your approval',
            },
        ],
        footnote: 'SAP Digital Manufacturing capabilities vary by edition, release and how it was implemented at your plant.',
        cta: 'See what SAP Digital Manufacturing is missing on your line, and what it takes to connect it.',
    },

    connects: {
        heading: 'Everything FlowFuse reaches beyond the',
        highlight: 'SAP Production Connector',
        intro: 'FlowFuse runs next to your machines all the time. It reads the line, cleans and labels the data, and sends it to SAP over an outbound connection, so nothing on the floor is exposed to the internet.',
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
                description: 'Pick up what the line already records, wherever it lives today.',
                items: ['Your MES', 'SCADA and historians', 'Quality and test stations', 'Scales, scanners and label printers', 'SQL databases', 'Spreadsheets and CSV files'],
            },
            {
                icon: 'i-heroicons-cloud-arrow-up',
                title: 'Into SAP',
                description: 'Data arrives through the APIs SAP already publishes, so your SAP team keeps control of the model.',
                items: ['SAP Digital Manufacturing APIs', 'SAP S/4HANA OData APIs', 'SAP Integration Suite', 'MQTT', 'OPC UA', 'Outbound HTTPS only'],
            },
        ],
    },

    applications: {
        heading: 'What FlowFuse adds to',
        highlight: 'SAP Digital Manufacturing',
        intro: 'Our forward-deployed engineers build the first application with your team on one line, so it fits how your plant runs, then help you roll it out to every plant. The return starts with that first connection, not at the end of a migration.',
        items: [
            {
                title: 'Give SAP live machine data',
                description: 'FlowFuse reads every PLC and machine on the line, older ones included, and sends counts, states and alarms to SAP Digital Manufacturing as they happen. Operators stop typing counts in by hand, and SAP records what the line actually made.',
                image: { src: '/images/use-cases/mes/flow-editor.webp', alt: 'A FlowFuse flow reading PLC and Modbus data and publishing it to production topics', width: 1284, height: 846 },
                variant: 'indigo',
                link: { to: '/integrations/', label: 'Browse integrations' },
            },
            {
                title: 'Connect the systems outside SAP',
                description: 'Test stations, quality systems, scales and label printers send results and serial numbers to SAP without anyone re-keying them. SAP sends back the order, the operation and the label. FlowFuse maps the fields, retries failed sends and keeps a record of every exchange.',
                exchange: {
                    label: 'Diagram: test results, weights and serial numbers flow from non-SAP plant systems through FlowFuse into SAP Digital Manufacturing, and orders, operations and labels flow from SAP back through FlowFuse to those systems. FlowFuse maps the fields, retries failed sends and records every exchange.',
                    left: { icon: 'i-heroicons-beaker', title: 'Plant systems', subtitle: 'Quality, test, labeling' },
                    right: { logo: SAP_LOGO, title: 'Digital Manufacturing' },
                    middle: ['Maps the fields', 'Retries failed sends', 'Records every exchange'],
                    forward: 'Test results, weights, serial numbers',
                    back: 'Orders, operations, labels',
                },
                variant: 'indigo',
                link: { to: '/use-cases/mes/', label: 'See how FlowFuse works alongside your MES' },
            },
            {
                title: 'Roll it out to every plant',
                description: 'Build the SAP Digital Manufacturing integration once, test it, then push the same version to every plant through a [DevOps pipeline](/docs/user/devops-pipelines/). Each plant runs the same flows instead of its own one-off project, and a bad change rolls back with a [snapshot](/docs/user/snapshots/).',
                image: { src: '/images/teams/pipelines-plants.webp', alt: 'FlowFuse DevOps pipeline pushing Development to Staging, then Staging to Production, where every device in the America group moves to the new snapshot', width: 1600, height: 1077 },
                variant: 'red',
                link: { to: '/use-cases/remote-device-management/', label: 'Learn about remote device management' },
            },
        ],
    },

    agents: {
        heading: 'Agents for SAP Digital Manufacturing that',
        highlight: 'do the work',
        tail: ', with your approval.',
        items: [
            {
                icon: 'i-heroicons-sparkles',
                title: 'AI builds the flows for you',
                description: 'Tell [FlowFuse Expert](/blog/2025/10/introducing-flowfuse-expert/) what SAP needs, such as each test station\'s results against the order. It builds the flow and waits for your team\'s approval before it goes live.',
            },
            {
                icon: 'i-heroicons-chat-bubble-left-right',
                title: 'Bring the agent you already use',
                description: '[Connect Microsoft Copilot, ChatGPT, Claude](/blog/2026/09/industrial-ai-agent/) or a local model. Agents reach only the teams you allow, and every action they take is logged.',
            },
            {
                icon: 'i-heroicons-cpu-chip',
                title: 'Agents that work with live line data',
                description: 'Turn a flow into a tool an agent can call with the [MCP nodes](/docs/flowfuse-nodes/mcp/), so it can answer why Line 2 fell behind its plan from the same data SAP sees.',
            },
        ],
    },

    steps: {
        eyebrow: 'How it works',
        heading: 'Connect SAP Digital Manufacturing to the line',
        highlight: 'in four steps',
        items: [
            { title: 'Pick one line', description: 'Tell us which line, and what SAP is missing there today.' },
            { title: 'Connect the machines', description: 'Run FlowFuse on a gateway or server you own, and read the PLCs on that line.' },
            { title: 'Connect SAP', description: 'Map the data to the interfaces SAP already has, with your SAP team.' },
            { title: 'Roll out to every plant', description: 'Push the tested flows to every site through a DevOps pipeline.' },
        ],
        cta: 'Our engineers set this up with your team and build the first application on it.',
    },

    faq: [
        {
            question: 'What is the SAP Production Connector?',
            answer: 'The SAP Production Connector is SAP\'s component for connecting the shop floor to SAP Digital Manufacturing. FlowFuse works alongside it rather than replacing it, and connects SAP Digital Manufacturing to every PLC on the line and to the quality, test and labeling systems outside SAP, managed from one place.',
        },
        {
            question: 'Does FlowFuse replace SAP Digital Manufacturing?',
            answer: 'No, nothing is torn out. SAP Digital Manufacturing stays your MES, and FlowFuse connects it to the machines and systems it doesn\'t reach on its own, with AI agents that work with them. Every connection adds to the value of the SAP you already have.',
        },
        {
            question: 'How does FlowFuse connect to SAP Digital Manufacturing?',
            answer: 'FlowFuse runs on a gateway or server in your plant, reads the line, and calls the APIs SAP publishes for Digital Manufacturing over an outbound HTTPS connection. Nothing on the plant floor accepts connections from the internet, and if the link drops, the flow can hold the data and send it once the link is back. Our engineers agree the approach with your SAP team on the first line.',
        },
        {
            question: 'Which machines can FlowFuse read?',
            answer: 'Siemens S7, Allen-Bradley, Modbus, OPC UA and MQTT devices, and older machines through serial and digital I/O. Node-RED has thousands of [integrations](/integrations/), so machines from different vendors and decades feed SAP the same way.',
        },
        {
            question: 'Do we need SAP to set this up?',
            answer: 'No. FlowFuse is independent of SAP and uses the APIs SAP already publishes, so it doesn\'t change your SAP configuration or support. Our engineers work with your SAP team, and your SAP partner if you have one.',
        },
        {
            question: 'How do AI agents work with SAP Digital Manufacturing data?',
            answer: '[FlowFuse Expert](/ai/) builds and changes the flows that feed SAP Digital Manufacturing, and a person approves every change before it goes live. You can also connect the agents your company already uses, such as Microsoft Copilot, ChatGPT or Claude. Agents reach only the teams you allow, and every action is logged.',
        },
        {
            question: 'Where does our production data go?',
            answer: 'Flows on your own gateways and servers run on your network, so machine data goes only where those flows send it, such as SAP or your own database. FlowFuse Cloud keeps your flows and settings in the EU, and your devices reach it through outbound connections. You can also [host FlowFuse yourself](/docs/install/). Our [security statement](/platform/security/) has the details.',
        },
        {
            question: 'How do we get started?',
            answer: '[Book a demo](/book-demo/) and tell us about one line. Our engineers work with your team to find the machine data and systems SAP isn\'t getting yet, build the first application with you, then help you roll it out to every plant.',
        },
    ],

    closing: {
        heading: 'Get the full value of SAP Digital Manufacturing.',
        description: 'Book a demo and tell us about one line. One of our engineers will show you the data and systems SAP isn\'t getting yet, and build the first connection with you.',
    },

    trademarks: 'SAP, SAP Digital Manufacturing and SAP S/4HANA are trademarks or registered trademarks of SAP SE. FlowFuse is not affiliated with or endorsed by SAP.',
}

export default page
