// Redirects for retired 11ty routes, migrated here from the old `src/redirects.njk`
// (which rendered a Netlify `_redirects` file). Nuxt is now the front door for every
// route, so these are handled as native Nitro route rules instead of relying on
// Netlify's `_redirects` convention.
//
// TODO: longer term, consider moving these to netlify.toml so they run as edge-level
// redirects instead of inside the Nuxt/Nitro server — see the flowforge.com/flowfuze.com
// domain redirects already there for the pattern.
import type { NitroRouteRules } from 'nitropack'

import { nodeRedRedirects } from './redirects-node-red'

export const redirects: Record<string, NitroRouteRules> = {
    // src/careers.njk was a page whose only content was a <script> calling
    // location.replace(site.jobBoard). A real redirect instead: no blank page while the
    // script runs, and it works with JavaScript disabled. 302 rather than 301 because the
    // board's address is not a permanent property of this URL.
    '/careers/': { redirect: { to: 'https://boards.greenhouse.io/flowfuse', statusCode: 302 } },
    ...nodeRedRedirects,
    '/handbook/product/': { redirect: { to: '/handbook/engineering/product/', statusCode: 301 } },
    '/handbook/product/blueprints/': { redirect: { to: '/handbook/engineering/blueprints/', statusCode: 301 } },
    '/handbook/engineering/product/blueprints/': { redirect: { to: '/handbook/engineering/blueprints/', statusCode: 301 } },
    '/handbook/engineering/product/vision/': { redirect: { to: '/handbook/engineering/product/', statusCode: 301 } },
    '/handbook/engineering/product/strategy/': { redirect: { to: '/handbook/engineering/product/', statusCode: 301 } },
    '/handbook/product/feedback/': { redirect: { to: '/handbook/engineering/product/feedback/', statusCode: 301 } },
    '/handbook/product/glossary/': { redirect: { to: '/handbook/engineering/product/glossary/', statusCode: 301 } },
    '/handbook/product/verticals/': { redirect: { to: '/handbook/engineering/product/verticals/', statusCode: 301 } },
    '/handbook/product/metrics/': { redirect: { to: '/handbook/engineering/product/metrics/', statusCode: 301 } },
    '/handbook/product/dashboard/': { redirect: { to: '/handbook/engineering/dashboard/', statusCode: 301 } },
    '/handbook/engineering/product/dashboard/': { redirect: { to: '/handbook/engineering/dashboard/', statusCode: 301 } },
    '/handbook/product/personas/': { redirect: { to: '/handbook/engineering/product/personas/', statusCode: 301 } },
    '/handbook/product/pricing/': { redirect: { to: '/handbook/engineering/product/pricing/', statusCode: 301 } },
    '/handbook/product/principles/': { redirect: { to: '/handbook/engineering/product/principles/', statusCode: 301 } },
    '/handbook/product/telemetry/': { redirect: { to: '/handbook/engineering/product/telemetry/', statusCode: 301 } },
    '/handbook/product/versioning/': { redirect: { to: '/handbook/engineering/product/versioning/', statusCode: 301 } },
    '/handbook/development/release/': { redirect: { to: '/handbook/engineering/releases/', statusCode: 301 } },
    '/handbook/development/observability/': { redirect: { to: '/handbook/engineering/ops/observability/', statusCode: 301 } },
    '/handbook/development/staging/': { redirect: { to: '/handbook/engineering/ops/staging/', statusCode: 301 } },
    '/handbook/development/how-we-work/staging/': { redirect: { to: '/handbook/engineering/ops/staging/', statusCode: 301 } },
    '/handbook/development/how-we-work/security/': { redirect: { to: '/handbook/engineering/security/', statusCode: 301 } },
    '/handbook/development/how-we-work/packaging/': { redirect: { to: '/handbook/engineering/packaging/', statusCode: 301 } },
    '/handbook/development/how-we-work/contributing/': { redirect: { to: '/handbook/engineering/contributing/', statusCode: 301 } },
    '/handbook/development/how-we-work/': { redirect: { to: '/handbook/engineering/', statusCode: 301 } },
    '/platform/features/': { redirect: { to: '/product/', statusCode: 301 } },
    '/product/why-flowfuse/': { redirect: { to: '/product/', statusCode: 301 } },
    '/features/': { redirect: { to: '/product/', statusCode: 301 } },
    '/blog/2024/03/flowfuse-self-hosted-starter-resource-limits/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/unified-namespace/': { redirect: { to: '/use-cases/uns/', statusCode: 301 } },
    '/solutions/manufacturing/': { redirect: { to: '/use-cases/it-ot-middleware/', statusCode: 301 } },
    '/solutions/device-management/': { redirect: { to: '/use-cases/remote-device-management/', statusCode: 301 } },
    '/blueprints/manufacturing/andon-task/': { redirect: { to: '/blueprints/manufacturing/andon-system/', statusCode: 301 } },
    '/email-signature/': { redirect: { to: '/handbook/design/branding/#email-signature', statusCode: 301 } },
    '/landing/technology-migration-1/': { redirect: { to: '/vs/kepware/', statusCode: 301 } },
    '/landing/technology-migration-2/': { redirect: { to: '/vs/kepware/', statusCode: 301 } },
    '/blog/2025/10/the-ai-orchestation-hype/': { redirect: { to: '/blog/2025/10/the-ai-orchestration-hype/', statusCode: 301 } },
    '/node-red/core-nodes/mqtt/': { redirect: { to: '/docs/node-red/core-nodes/network/mqtt-in/', statusCode: 301 } },
    '/blueprints/manufacturing/manufacturing-support-request/': { redirect: { to: '/blueprints/manufacturing/andon-system/', statusCode: 301 } },
    '/blueprints/other/remote-buffering/': { redirect: { to: '/blueprints/getting-started/store-and-forward/', statusCode: 301 } },
    '/vs/tulip/': { redirect: { to: '/integrations/tulip-connector/', statusCode: 301 } },
    '/landing/tulip/': { redirect: { to: '/integrations/tulip-connector/', statusCode: 301 } },
    // One structured /llms.txt replaces the full dump and nuxt-ai-ready's paginated index.
    '/llms-full.txt': { redirect: { to: '/llms.txt', statusCode: 301 } },
    '/llms/**': { redirect: { to: '/llms.txt', statusCode: 301 } },
    '/product/security/': { redirect: { to: '/platform/security/', statusCode: 301 } },
    '/product/features/': { redirect: { to: '/product/', statusCode: 301 } },
    '/product/device-agent/': { redirect: { to: '/platform/device-agent/', statusCode: 301 } },
    '/product/dashboard/': { redirect: { to: '/platform/dashboard/', statusCode: 301 } },
    '/team/': { redirect: { to: '/about/', statusCode: 301 } },
    '/team': { redirect: { to: '/about/', statusCode: 301 } },
    '/docs/user/assistant/': { redirect: { to: '/docs/user/expert/', statusCode: 301 } },
    '/docs/flowfuse-nodes/ai/onxx/': { redirect: { to: '/docs/flowfuse-nodes/ai/onnx/', statusCode: 301 } },
    '/handbook/development/': { redirect: { to: '/handbook/engineering/', statusCode: 301 } },
    '/handbook/development/tools/': { redirect: { to: '/handbook/engineering/tools/', statusCode: 301 } },
    '/handbook/development/support/': { redirect: { to: '/handbook/engineering/support/', statusCode: 301 } },
    '/handbook/development/support/triage/': { redirect: { to: '/handbook/engineering/support/triage/', statusCode: 301 } },
    '/handbook/development/support/troubleshooting/': { redirect: { to: '/handbook/engineering/support/troubleshooting/', statusCode: 301 } },
    '/handbook/development/project-management/': { redirect: { to: '/handbook/engineering/project-management/', statusCode: 301 } },
    '/handbook/development/ops/deployment/': { redirect: { to: '/handbook/engineering/ops/deployment/', statusCode: 301 } },
    '/handbook/development/ops/dedicated/': { redirect: { to: '/handbook/engineering/ops/dedicated/', statusCode: 301 } },
    '/handbook/development/ops/incident-response/': { redirect: { to: '/handbook/engineering/ops/incident-response/', statusCode: 301 } },
    '/handbook/development/ops/production/': { redirect: { to: '/handbook/engineering/ops/production/', statusCode: 301 } },
    '/handbook/development/ops/self-hosted-assistant/': { redirect: { to: '/handbook/engineering/ops/self-hosted-assistant/', statusCode: 301 } },
    '/handbook/development/ops/production-stack-update/': { redirect: { to: '/handbook/engineering/ops/production-stack-update/', statusCode: 301 } },
    '/handbook/development/frontend/': { redirect: { to: '/handbook/engineering/frontend/', statusCode: 301 } },
    '/handbook/development/frontend/data-attributes/': { redirect: { to: '/handbook/engineering/frontend/data-attributes/', statusCode: 301 } },
    '/handbook/development/frontend/layouts/': { redirect: { to: '/handbook/engineering/frontend/layouts/', statusCode: 301 } },
    '/handbook/development/frontend/services/': { redirect: { to: '/handbook/engineering/frontend/services/', statusCode: 301 } },
    '/handbook/development/frontend/testing/': { redirect: { to: '/handbook/engineering/frontend/testing/', statusCode: 301 } },
    '/handbook/development/contributing/certified-nodes/': { redirect: { to: '/handbook/engineering/ops/certified-nodes/', statusCode: 301 } },
    '/handbook/engineering/contributing/certified-nodes/': { redirect: { to: '/handbook/engineering/ops/certified-nodes/', statusCode: 301 } },
    '/handbook/development/contributing/ff-tables/': { redirect: { to: '/handbook/engineering/contributing/ff-tables/', statusCode: 301 } },
    '/handbook/development/contributing/team-npm-registry/': { redirect: { to: '/handbook/engineering/contributing/team-npm-registry/', statusCode: 301 } },
    '/handbook/development/releases/dashboard-2/': { redirect: { to: '/handbook/engineering/releases/dashboard-2/', statusCode: 301 } },
    '/handbook/development/releases/process/': { redirect: { to: '/handbook/engineering/releases/process/', statusCode: 301 } },
    '/handbook/development/releases/digital-ocean/': { redirect: { to: '/handbook/engineering/releases/digital-ocean/', statusCode: 301 } },
    '/solutions/data-integration/': { redirect: { to: '/use-cases/data-integration/', statusCode: 301 } },
    '/solutions/edge-connectivity/': { redirect: { to: '/use-cases/remote-device-management/', statusCode: 301 } },
    '/use-cases/edge-connectivity/': { redirect: { to: '/use-cases/remote-device-management/', statusCode: 301 } },
    '/solutions/it-ot-middleware/': { redirect: { to: '/use-cases/it-ot-middleware/', statusCode: 301 } },
    '/solutions/mes/': { redirect: { to: '/use-cases/mes/', statusCode: 301 } },
    '/solutions/scada/': { redirect: { to: '/use-cases/scada/', statusCode: 301 } },
    '/solutions/uns/': { redirect: { to: '/use-cases/uns/', statusCode: 301 } },
    '/use-cases/production-monitoring/': { redirect: { to: '/use-cases/production-line-monitoring/', statusCode: 301 } },
    '/use-cases/production-monitoring': { redirect: { to: '/use-cases/production-line-monitoring/', statusCode: 301 } },
    '/certified-nodes/': { redirect: { to: '/integrations/?certified=1', statusCode: 301 } },
    '/certified-nodes/**': { redirect: { to: '/integrations/?certified=1', statusCode: 301 } },
    // 11ty copied every `images/` directory under src/ to the output, including the one in
    // its template tree, so these industry illustrations were also served from this path.
    // The same files are at /images/industries/.
    '/_includes/images/industries/**': { redirect: { to: '/images/industries/**', statusCode: 301 } },
    '/docs/install/local/': { redirect: { to: '/docs/install/introduction/', statusCode: 301 } },
    '/docs/install/email_providers/': { redirect: { to: '/docs/install/email-providers/', statusCode: 301 } },
    '/docs/admin/user_management/': { redirect: { to: '/docs/admin/user-management/', statusCode: 301 } },
    '/docs/install/kubernetes/aws_terraform/': { redirect: { to: '/docs/install/kubernetes/aws-terraform/', statusCode: 301 } },
    '/legal/terms/': { redirect: { to: '/terms/', statusCode: 301 } },
    '/book-a-demo/': { redirect: { to: '/book-demo/', statusCode: 301 } },
    '/roi/': { redirect: { to: '/resources/roi-calculator/', statusCode: 301 } },
    '/education/': { redirect: { to: '/docs/node-red/', statusCode: 301 } },
    '/handbook/marketing/education/': { redirect: { to: '/handbook/marketing/', statusCode: 301 } },
    '/handbook/sales/org/account-executives/': { redirect: { to: '/handbook/sales/sales-team/', statusCode: 301 } },
    '/handbook/sales/org/': { redirect: { to: '/handbook/sales/', statusCode: 301 } },
    '/handbook/sales/meetings/poc/': { redirect: { to: '/handbook/sales/meetings/pov/', statusCode: 301 } },
    '/blog/2025/04/building-oee-dashboard-with-flowfuse-part-1/': { redirect: { to: '/blog/2025/04/what-is-an-oee-dashboard/', statusCode: 301 } },
    '/blog/2025/04/building-oee-dashboard-with-flowfuse-2/': { redirect: { to: '/blog/2025/04/build-manufacturing-oee-dashboard/', statusCode: 301 } },
    '/blog/2025/04/building-oee-dashboard-with-flowfuse-part-3/': { redirect: { to: '/blog/2025/04/design-and-scale-oee-dashboard/', statusCode: 301 } },
    '/blog/2025/12/what-is-mttf/': { redirect: { to: '/blog/2025/12/mttf-vs-mtbf-vs-mttr/', statusCode: 301 } },

    '/handbook/development/contributing/': { redirect: { to: '/handbook/engineering/contributing/', statusCode: 301 } },
    '/changelog/2025/06/instance-performance-view/': { redirect: { to: '/changelog/2025/06/team-performance-view/', statusCode: 301 } },
    '/integrations/node-red-contrib-abb-gofa': { redirect: { to: '/integrations/', statusCode: 301 } },
    '/integrations/node-red-contrib-opcua/PLC_1.xml': { redirect: { to: '/integrations/node-red-contrib-opcua/', statusCode: 301 } },
    '/handbook/engineering/product/product%20swimlanes/': { redirect: { to: '/handbook/engineering/product/product-swimlanes/', statusCode: 301 } },
    '/ingest': { redirect: { to: '/', statusCode: 301 } },
    '/customer-stories/leveraging-node-red-and-flowfuse-to-automate-precision-manufacturing': { redirect: { to: '/customer-stories/precision-manufacturing-shop-floor-automation/', statusCode: 301 } },
    '/customer-stories/leveraging-node-red-and-flowfuse-to-automate-precision-manufacturing/': { redirect: { to: '/customer-stories/precision-manufacturing-shop-floor-automation/', statusCode: 301 } },
    '/customer-stories/scaling-industrial-iot-operations-while-maintaining-competitive-edge': { redirect: { to: '/customer-stories/multi-plant-machine-data-collection/', statusCode: 301 } },
    '/customer-stories/scaling-industrial-iot-operations-while-maintaining-competitive-edge/': { redirect: { to: '/customer-stories/multi-plant-machine-data-collection/', statusCode: 301 } },
    '/customer-stories/energinet-streamlining-critical-infrastructure-data-management': { redirect: { to: '/customer-stories/asset-condition-monitoring-power-grid/', statusCode: 301 } },
    '/customer-stories/energinet-streamlining-critical-infrastructure-data-management/': { redirect: { to: '/customer-stories/asset-condition-monitoring-power-grid/', statusCode: 301 } },
    '/handbook/marketing/customer-stories': { redirect: { to: '/handbook/marketing/content-strategy/customer-stories/', statusCode: 301 } },
    '/handbook/marketing/customer-stories/': { redirect: { to: '/handbook/marketing/content-strategy/customer-stories/', statusCode: 301 } },
    '/blog/2023/08/new-starter-tier/': { redirect: { to: '/pricing/', statusCode: 301 } },

    // Posts that taught FlowFuse as self-serve hosted Node-RED, the old free and paid
    // tiers, or professional services. Retired with the move to selling deployments
    // (Foundation Partnership). 302 as agreed with marketing.
    '/blog/2022/02/announcing-flowforge-cloud/': { redirect: { to: '/build-with-us/', statusCode: 302 } },
    '/blog/2022/04/flowforge-accepting-customers/': { redirect: { to: '/build-with-us/', statusCode: 302 } },
    '/blog/2022/05/sign-up-for-flowforge-cloud/': { redirect: { to: '/build-with-us/', statusCode: 302 } },
    '/blog/2022/07/new-projecttype/': { redirect: { to: '/pricing/', statusCode: 302 } },
    '/blog/2023/03/ibmcloud-starter-removed/': { redirect: { to: '/build-with-us/', statusCode: 302 } },
    '/blog/2023/08/flowfuse-1-11-release/': { redirect: { to: '/pricing/', statusCode: 302 } },
    '/blog/2023/08/open-source-is-a-tier-not-competition/': { redirect: { to: '/pricing/', statusCode: 302 } },
    '/blog/2024/02/professional-services-for-node-red/': { redirect: { to: '/build-with-us/', statusCode: 302 } },
    '/professional-services/': { redirect: { to: '/build-with-us/', statusCode: 302 } },
    '/blog/2024/03/flowfuse-self-hosted-open-source-resource-limits/': { redirect: { to: '/pricing/', statusCode: 302 } },
    '/blog/2024/05/product-strategy-updates/': { redirect: { to: '/platform/why-flowfuse/', statusCode: 302 } },
    '/blog/2024/12/flowfuse-release-2-12/': { redirect: { to: '/pricing/', statusCode: 302 } },
    '/blog/2025/08/flowfuse-why-pricing-matters/': { redirect: { to: '/build-with-us/', statusCode: 302 } },

    '/handbook/peopleops/job-descriptions/technical-product-manager': { redirect: { to: '/handbook/peopleops/job-descriptions/product-manager-platform/', statusCode: 301 } },
    '/handbook/peopleops/job-descriptions/technical-product-manager/': { redirect: { to: '/handbook/peopleops/job-descriptions/product-manager-platform/', statusCode: 301 } },
    '/handbook/peopleops/job-descriptions/product-manager': { redirect: { to: '/handbook/peopleops/job-descriptions/product-manager-platform/', statusCode: 301 } },
    '/handbook/peopleops/job-descriptions/product-manager/': { redirect: { to: '/handbook/peopleops/job-descriptions/product-manager-platform/', statusCode: 301 } },
    '/node-red/fundamentals/': { redirect: { to: '/blog/2023/01/getting-started-with-node-red/', statusCode: 301 } },
    '/webinars/mqtt-vs-opc-ua-industrial-data-showdown/': { redirect: { to: '/webinars/2026/mqtt-vs-opc-ua-industrial-data-showdown/', statusCode: 301 } },
    '/handbook/marketing/email/': { redirect: { to: '/handbook/marketing/', statusCode: 301 } },
    '/blog/community/': { redirect: { to: '/blog/', statusCode: 301 } },
    '/blog/community/1/': { redirect: { to: '/blog/', statusCode: 301 } },
    '/handbook/development/security': { redirect: { to: '/handbook/engineering/security/', statusCode: 301 } },
    '/handbook/development/security/': { redirect: { to: '/handbook/engineering/security/', statusCode: 301 } },
    '/handbook/development/packaging/': { redirect: { to: '/handbook/engineering/packaging/', statusCode: 301 } },
    '/get-started/': { redirect: { to: '/', statusCode: 301 } },
    // The self-serve free trial is retired. These used to send visitors straight to
    // the app's sign-up form; they now land on the page explaining the new model.
    '/sign-up/': { redirect: { to: '/build-with-us/', statusCode: 301 } },
    '/cloud/': { redirect: { to: '/build-with-us/', statusCode: 301 } },
    '/platform/cloud/': { redirect: { to: '/build-with-us/', statusCode: 301 } },
    '/blog/2024/07/calling-python-script-from-node-red/example.py': { redirect: { to: '/blog/2024/07/calling-python-script-from-node-red/', statusCode: 301 } },
    '/handbook/customer/sales/regions/': { redirect: { to: '/handbook/sales/regions/', statusCode: 301 } },
    '/handbook/sales/v2/edge-connect-process/': { redirect: { to: '/handbook/sales/processes/', statusCode: 301 } },
    '/handbook/sales/edge-connect-process/': { redirect: { to: '/handbook/sales/processes/', statusCode: 301 } },
    '/handbook/sales/v2/': { redirect: { to: '/handbook/sales/', statusCode: 301 } },
    '/handbook/development/ops/': { redirect: { to: '/handbook/engineering/ops/', statusCode: 301 } },
    '/handbook/development/ab-testing/': { redirect: { to: '/handbook/engineering/', statusCode: 301 } },
    '/handbook/development/ops/staging/': { redirect: { to: '/handbook/engineering/ops/staging/', statusCode: 301 } },
    '/jobs/dashboard-2-fe-engineer/': { redirect: { to: '/', statusCode: 301 } },
    '/product/cloud/': { redirect: { to: '/product/hub/', statusCode: 301 } },
    '/handbook/development/ops/observability': { redirect: { to: '/handbook/engineering/ops/observability/', statusCode: 301 } },
    '/handbook/development/ops/observability/': { redirect: { to: '/handbook/engineering/ops/observability/', statusCode: 301 } },
    '/handbook/product/strategy/': { redirect: { to: '/handbook/product/', statusCode: 301 } },
    '/docs/user/assistant': { redirect: { to: '/docs/user/expert/', statusCode: 301 } },
    '/handbook/marketing/videos/': { redirect: { to: '/handbook/design/videos/', statusCode: 301 } },
    '/handbook/development/releases': { redirect: { to: '/handbook/engineering/releases/', statusCode: 301 } },
    '/handbook/development/releases/': { redirect: { to: '/handbook/engineering/releases/', statusCode: 301 } },
    '/handbook/peopleops/job-descriptions/dashboard-engineer/': { redirect: { to: '/handbook/peopleops/job-descriptions/', statusCode: 301 } },

    // The changelog was paginated 19 entries to a page, which at 181 entries reached
    // /changelog/10/. It is one page now, grouped by release and revealed as you
    // scroll, so the numbered pages fold back into the listing.
    ...Object.fromEntries(
        Array.from({ length: 9 }, (_, i) => [
            `/changelog/${i + 2}/`,
            { redirect: { to: '/changelog/', statusCode: 301 } },
        ])
    ),

    // The Application Guide moved under /docs when it became part of the documentation
    // set: its pages are now overlaid onto the docs content tree from
    // nuxt/content-guides/ (see nuxt/lib/guides-sync.mjs). Every previously published
    // URL is listed, including the two guides' own index pages, which became the
    // section indexes of their new docs sections.
    '/application-guide/': { redirect: { to: '/docs/application-guide/', statusCode: 301 } },
    '/application-guide/flowfuse/app-delivery-methods/': { redirect: { to: '/docs/application-guide/app-delivery-methods/', statusCode: 301 } },
    '/application-guide/flowfuse/architectures/': { redirect: { to: '/docs/application-guide/architectures/', statusCode: 301 } },
    '/application-guide/flowfuse/data-plane/': { redirect: { to: '/docs/application-guide/data-plane/', statusCode: 301 } },
    '/application-guide/flowfuse/foundations/': { redirect: { to: '/docs/application-guide/foundations/', statusCode: 301 } },
    '/application-guide/flowfuse/hardware-apps/': { redirect: { to: '/docs/application-guide/app-delivery-methods/hardware-apps/', statusCode: 301 } },
    '/application-guide/flowfuse/iiot-architectures/': { redirect: { to: '/docs/application-guide/architectures/iiot/', statusCode: 301 } },
    '/application-guide/flowfuse/it-architectures/': { redirect: { to: '/docs/application-guide/architectures/it/', statusCode: 301 } },
    '/application-guide/flowfuse/ot-architectures/': { redirect: { to: '/docs/application-guide/architectures/ot/', statusCode: 301 } },
    '/application-guide/flowfuse/overview/': { redirect: { to: '/docs/application-guide/', statusCode: 301 } },
    '/application-guide/flowfuse/software-apps/': { redirect: { to: '/docs/application-guide/app-delivery-methods/software-apps/', statusCode: 301 } },
    '/application-guide/flowfuse/worked-example/': { redirect: { to: '/docs/application-guide/worked-examples/oee/', statusCode: 301 } },
    '/application-guide/flowfuse/worked-examples/': { redirect: { to: '/docs/application-guide/worked-examples/', statusCode: 301 } },
    '/application-guide/node-red/design-patterns/': { redirect: { to: '/docs/node-red-guide/patterns/design-patterns/', statusCode: 301 } },
    '/application-guide/node-red/foundations/': { redirect: { to: '/docs/node-red-guide/foundations/', statusCode: 301 } },
    '/application-guide/node-red/good-form/': { redirect: { to: '/docs/node-red-guide/patterns/good-form/', statusCode: 301 } },
    '/application-guide/node-red/handling-data/': { redirect: { to: '/docs/node-red-guide/patterns/handling-data/', statusCode: 301 } },
    '/application-guide/node-red/oee-central-dashboard/': { redirect: { to: '/docs/node-red-guide/worked-examples/oee-central-dashboard/', statusCode: 301 } },
    '/application-guide/node-red/oee-edge-aggregator/': { redirect: { to: '/docs/node-red-guide/worked-examples/oee-edge-aggregator/', statusCode: 301 } },
    '/application-guide/node-red/overview/': { redirect: { to: '/docs/node-red-guide/', statusCode: 301 } },
    '/application-guide/node-red/patterns/': { redirect: { to: '/docs/node-red-guide/patterns/', statusCode: 301 } },
    '/application-guide/node-red/worked-examples/': { redirect: { to: '/docs/node-red-guide/worked-examples/', statusCode: 301 } },

    // /community/newsletter/ was an orphan page: nothing on the site links to it, its
    // archive of past issues hadn't been updated since November 2023, and the sign-up
    // form it hosted is duplicated elsewhere (src/_includes/explore-more-content.njk,
    // nuxt/components/ThankYouExploreMore.vue). Removed rather than ported.
    '/community/newsletter/': { redirect: { to: '/blog/', statusCode: 301 } },

    // /free-consultation/ was also an orphan: its one referring link
    // (src/blog/2024/03/low-code-is-better.md) now points at /contact-us/ instead, and
    // nothing else on the site linked to it. Removed rather than ported; redirected to
    // /contact-us/ (the nearest live equivalent) for anyone with an old bookmark or an
    // indexed link.
    '/free-consultation/': { redirect: { to: '/contact-us/', statusCode: 301 } },
    '/industries-legacy/renewables': { redirect: { to: '/industries/energy-utilities/', statusCode: 301 } },

    // The Aerospace Components and Aviation & Aerospace industry pages were merged into
    // one (two LPs for the same buyer didn't make sense): /industries/aviation-aerospace/
    // is the surviving page, with component-manufacturing content folded into its
    // Applications section.
    '/industries/aerospace-components/': { redirect: { to: '/industries/aviation-aerospace/', statusCode: 301 } },

    // Posts about tiers and prices that no longer exist (Starter, Pro, Team, the free tier,
    // the old Enterprise package), retired once Edge, Hub and Fleet replaced them.
    '/blog/2025/08/annual_billing/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/blog/2026/03/enterprise-packaging-updates/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/changelog/2025/07/team-to-pro-plan-rename/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/changelog/2025/03/free-tier/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/changelog/2025/01/free-tier-onboarding/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/changelog/2024/02/device-pricing-change/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/changelog/2024/04/pricing-change/': { redirect: { to: '/pricing/', statusCode: 301 } },
    '/changelog/2023/09/introduction-enterprise-tier/': { redirect: { to: '/pricing/', statusCode: 301 } },
}
