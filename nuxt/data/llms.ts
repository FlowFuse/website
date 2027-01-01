// Curated parts of /llms.txt (https://llmstxt.org). nuxt.config.ts passes these to nuxt-llms,
// which appends the sections built from @nuxt/content collections (stories, docs, blog, ...).
//
// The summary and the "About FlowFuse" text follow the homepage (pages/index.vue). When the
// homepage messaging changes, change it here too. Every link is a public page in the sitemap:
// no handbook, landing, thank-you or event pages.
import site from './site.json'

const url = (path: string) => `${site.baseURL}${path}`

type Link = { title: string, href: string, description?: string }
type Section = { title: string, description?: string, links: Link[] }

// The blockquote under the H1: what FlowFuse is, in one sentence.
export const llmsSummary = 'FlowFuse delivers proven solutions to critical manufacturing problems using the equipment you already run. Our software, reusable patterns and engineers get the first one live, and every site after starts from that foundation.'

const about = [
    'FlowFuse solves hard operational problems for manufacturers, asset operators and the companies that service industrial equipment: scrap and rework, late orders, unplanned stops and the cost behind them. It combines an industrial application platform built on open-source Node-RED with engineers who build the first solution with your team.',
    'That first solution, the Foundation Partnership, runs on the equipment a plant already has and sets up the integrations, data models, deployment patterns and governance every later site reuses. A fix proven at one plant is rolled out to all of them, each site goes faster than the last, and the customer owns the result.',
    'FlowFuse connects to and extends existing MES, ERP, SCADA, PLCs and historians without replacing them. It is SOC 2 Type II certified and supports single sign-on, role-based access, audit logs, and self-hosted or air-gapped deployment. Customers include Walter (from 1 to 130+ instances across every site), Energinet (7,000 km of national grid monitored from one platform) and Aperia Technologies (torque specs updated on 15 controllers in minutes).',
].join('\n\n')

export const llmsSections: Section[] = [
    {
        title: 'About FlowFuse',
        description: about,
        links: [
            { title: 'Home', href: url('/'), description: 'Deploy proven industrial solutions at every site' },
            { title: 'Foundation Partnership', href: url('/build-with-us/'), description: 'How the first solution gets built with FlowFuse engineers, and the foundation every plant reuses' },
            { title: 'Why FlowFuse', href: url('/platform/why-flowfuse/'), description: 'What FlowFuse adds to Node-RED: security, governance, scale and AI' },
            { title: 'The platform', href: url('/product/'), description: 'One governed platform behind every solution, connected to your machines and reused at every plant' },
            { title: 'Industrial AI', href: url('/ai/'), description: 'FlowFuse Expert or your own agent builds the change and ships it to every site, behind your approvals' },
            { title: 'Security and compliance', href: url('/platform/security/'), description: 'SSO, MFA, role-based access, audit logs, encryption, SOC 2 Type II and GxP readiness' },
            { title: 'Pricing', href: url('/pricing/'), description: 'Products, plans and how to request a quote' },
            { title: 'Book a demo', href: url('/book-demo/'), description: 'Bring the problem that costs your operation the most' },
            { title: 'ROI calculator', href: url('/resources/roi-calculator/'), description: 'Estimate recovered engineering time, faster deployment and avoided downtime' },
            { title: 'About us', href: url('/about/'), description: 'The company behind FlowFuse' },
        ],
    },
    {
        title: 'Products',
        description: 'FlowFuse Hub, Edge and Fleet run on one platform, built on open-source Node-RED.',
        links: [
            { title: 'FlowFuse Hub', href: url('/product/hub/'), description: 'Connect ERPs, databases and cloud APIs into one governed system, for central IT and enterprise architecture teams' },
            { title: 'FlowFuse Edge', href: url('/product/edge/'), description: 'Connect PLCs, machines and controllers on the plant floor and standardize them at every site, for OT teams' },
            { title: 'FlowFuse Fleet', href: url('/product/fleet/'), description: 'Run Node-RED on thousands of distributed devices with remote updates and rollback, for OEMs, partners and asset operators' },
            { title: 'Device Agent', href: url('/platform/device-agent/'), description: 'Deploy, manage and roll back flows on edge devices without VPNs or inbound ports' },
            { title: 'FlowFuse Dashboard', href: url('/platform/dashboard/'), description: 'Production and IIoT dashboards for Node-RED, without writing CSS' },
            { title: 'Node-RED for the enterprise', href: url('/node-red/'), description: 'The same open-source Node-RED, with DevOps pipelines, access control, monitoring and fleet management' },
        ],
    },
    {
        title: 'Use cases',
        links: [
            { title: 'Production line monitoring', href: url('/use-cases/production-line-monitoring/'), description: 'Find hidden downtime, lost capacity and failing equipment, and act before the shift ends' },
            { title: 'IT/OT middleware', href: url('/use-cases/it-ot-middleware/'), description: 'Connect plants to ERP, MES and the cloud in both directions, governed by IT and run by OT' },
            { title: 'Unified Namespace (UNS)', href: url('/use-cases/uns/'), description: 'Connect every machine, contextualize raw tags, run an MQTT broker and manage the namespace across plants' },
            { title: 'MES', href: url('/use-cases/mes/'), description: 'Build apps and integrations around the MES you already run, without replacing it' },
            { title: 'SCADA', href: url('/use-cases/scada/'), description: 'Connect Ignition, WinCC and FactoryTalk to MES, ERP and the cloud, and keep your SCADA' },
            { title: 'Data integration', href: url('/use-cases/data-integration/'), description: 'Collect, transform and route data from any industrial source to any destination' },
            { title: 'Shop floor communication', href: url('/use-cases/shop-floor-communication/'), description: 'Andon, alerts and escalations that reach the right people in seconds' },
            { title: 'Remote device management', href: url('/use-cases/remote-device-management/'), description: 'See, change and deploy Node-RED on every machine in the field' },
        ],
    },
    {
        title: 'Integrations and connectors',
        description: 'FlowFuse works alongside the systems a plant already runs. It is not affiliated with the vendors below.',
        links: [
            { title: 'Integrations catalog', href: url('/integrations/'), description: 'Certified connectors for OPC UA, Modbus and MQTT, plus databases, APIs and cloud services' },
            { title: 'OPC UA client and server', href: url('/integrations/opcua/'), description: 'Connect, secure and bridge OPC UA with a FlowFuse Certified Node' },
            { title: 'Tulip connector', href: url('/integrations/tulip-connector/'), description: 'Connect Tulip to every PLC, your ERP and every Tulip Edge device' },
            { title: 'SAP connector', href: url('/integrations/sap-connector/'), description: 'Send orders from SAP S/4HANA or ECC to the line and post confirmations back as they happen' },
            { title: 'SAP Digital Manufacturing', href: url('/integrations/sap-production-connector/'), description: 'Connect SAP Digital Manufacturing to every PLC and the non-SAP systems in the plant' },
            { title: 'Siemens Opcenter', href: url('/integrations/opcenter-connect/'), description: 'Connect Opcenter to every PLC on the line, your ERP and every plant' },
            { title: 'AVEVA MES', href: url('/integrations/aveva-connect/'), description: 'Connect AVEVA MES to every PLC on the line, your ERP and every plant' },
            { title: 'Ignition', href: url('/integrations/ignition-module/'), description: 'Send Ignition tags, history and alarms to your MES, ERP and the cloud' },
            { title: 'Blueprints', href: url('/blueprints/'), description: 'Ready-to-use Node-RED application templates' },
        ],
    },
    {
        title: 'Industries',
        links: [
            { title: 'Automotive', href: url('/industries/automotive/'), description: 'Monitor, automate and standardize production across plants' },
            { title: 'Industrial machinery', href: url('/industries/industrial-machinery/'), description: 'Monitor CNC machines, PLCs and legacy equipment, with no vendor gateway' },
            { title: 'Building materials', href: url('/industries/building-materials/'), description: 'High-mix production, changeovers and unit traceability' },
            { title: 'Energy and utilities', href: url('/industries/energy-utilities/'), description: 'SCADA, PLCs and remote sites across water, grid and renewables' },
            { title: 'Aviation and aerospace', href: url('/industries/aviation-aerospace/'), description: 'Traceability, FAI and NCR workflows linked to every part serial' },
            { title: 'Food and beverage', href: url('/industries/food-beverage/'), description: 'Filling lines, packaging, MES, ERP and lab systems with batch traceability' },
            { title: 'Life sciences', href: url('/industries/life-sciences/'), description: 'Batch coordination and data integrity from development to GMP production' },
            { title: 'Electronics and appliances', href: url('/industries/electronics-appliances/'), description: 'SMT lines, test stations and inspection systems with traceability' },
            { title: 'Semiconductors', href: url('/industries/semiconductors/'), description: 'Cleanroom monitoring, SMT orchestration and yield optimization' },
        ],
    },
    {
        title: 'Teams',
        links: [
            { title: 'Manufacturing operations', href: url('/teams/manufacturing-operations/'), description: 'Output, downtime and quality live at every plant' },
            { title: 'Maintenance and reliability', href: url('/teams/maintenance-reliability/'), description: 'Turn machine conditions into CMMS work orders and move from reactive to planned' },
            { title: 'Automation and controls', href: url('/teams/automation-controls/'), description: 'Build once, deploy across sites in stages and roll back changes' },
            { title: 'Digital transformation', href: url('/teams/digital-transformation/'), description: 'Turn a successful pilot into one standard every plant adopts' },
        ],
    },
    {
        title: 'Comparisons',
        links: [
            { title: 'FlowFuse vs Ignition', href: url('/vs/ignition/') },
            { title: 'FlowFuse vs Kepware', href: url('/vs/kepware/') },
            { title: 'FlowFuse vs Litmus', href: url('/vs/litmus/') },
        ],
    },
    {
        title: 'Resources',
        links: [
            { title: 'Customer stories', href: url('/customer-stories/'), description: 'Results from industrial teams running FlowFuse' },
            { title: 'Publications', href: url('/resources/publications/'), description: 'Ebooks and whitepapers' },
            { title: 'Webinars', href: url('/webinars/'), description: 'Live and on-demand sessions' },
            { title: 'Documentation', href: url('/docs/'), description: 'Product documentation for FlowFuse Cloud and self-hosted FlowFuse' },
            { title: 'Application guide', href: url('/docs/application-guide/'), description: 'Patterns and architectures for building FlowFuse applications' },
        ],
    },
    {
        title: 'Support and partners',
        links: [
            { title: 'Help center', href: url('/support/'), description: 'Knowledge base and support tickets' },
            { title: 'Contact us', href: url('/contact-us/') },
            { title: 'Partners', href: url('/partners/'), description: 'Cloud, hardware, technology and consulting partners' },
            { title: 'Certify your hardware', href: url('/partners/certify-hardware/') },
            { title: 'Start a free trial', href: `${site.appURL}/account/create` },
        ],
    },
]
