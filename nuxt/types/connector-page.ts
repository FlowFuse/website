// Content for a "better together" connector page, rendered by
// components/integrations/ConnectorPage.vue. Each page under pages/integrations/ that uses it
// (tulip-connector.vue, ...) loads its copy from data/connector-pages/.
//
// Strings marked "inline markdown" go through <InlineMarkdown>, so they may carry
// [label](url) links, **bold** and *italic*. FAQ answers follow the Faq.vue rules.

export interface ConnectorLogo {
    src: string
    alt: string
    width: number
    height: number
    // Tailwind height class for the hero logo row, e.g. 'h-6'. Logos differ in how much
    // whitespace they carry, so each picks its own.
    class: string
}

// The two-way exchange panel drawn in markup in place of a screenshot (as on the Tulip page).
export interface ConnectorExchange {
    label: string // screen-reader description of the whole diagram
    left: { icon?: string, logo?: ConnectorLogo, title: string, subtitle?: string }
    right: { icon?: string, logo?: ConnectorLogo, title: string, subtitle?: string }
    // What FlowFuse does in the middle, three short lines at most.
    middle: string[]
    // Legend: what travels left to right, and right to left.
    forward: string
    back: string
}

export interface ConnectorApplication {
    title: string
    description: string // inline markdown
    image?: { src: string, alt: string, width: number, height: number }
    exchange?: ConnectorExchange
    variant: 'indigo' | 'red'
    link: { to: string, label: string }
}

export interface ConnectorPageContent {
    // Path of the page, with leading and trailing slash: '/integrations/tulip-connector/'
    path: string
    // The product, as people search for it: 'Tulip'.
    name: string
    // A shorter name where space is tight (table headers, the breadcrumb).
    shortName: string
    // Last breadcrumb item, in the words people search for. Defaults to '<shortName> Connector'.
    breadcrumb?: string
    // When the vendor has no logo in /public yet, the hero shows `name` as a text wordmark.
    logo?: ConnectorLogo

    metaTitle: string // ends in ' | FlowFuse'
    metaDescription: string
    ogImage: string

    hero: {
        eyebrow: string
        heading: string
        highlight: string // the red second half of the h1
        intro: string
        demoLinkLabel: string // the link next to the hero CTA that jumps to #how-it-works
    }

    // The hero video.
    video: {
        id: string // YouTube id
        title: string
        description: string // for the VideoObject structured data
        poster: string
        uploadDate: string // YouTube publish date, YYYY-MM-DD
    }

    together: {
        heading: string
        highlight: string
        intro: string
        rows: { area: string, alone: string, together: string }[] // `together` is inline markdown
        footnote: string
        cta: string
    }

    connects: {
        heading: string
        highlight: string
        intro: string
        groups: { icon: string, title: string, description: string, items: string[] }[]
    }

    // Customer proof, shown after the applications. Quotes are verbatim from a published story
    // or page, and `link` points at the story when there is one. Left out on pages without any.
    proof?: {
        eyebrow: string
        heading: string
        highlight: string
        quotes: { text: string, role: string, company: string, link?: { to: string, label: string } }[]
    }

    applications: {
        heading: string
        highlight: string
        intro: string
        items: ConnectorApplication[]
    }

    agents: {
        heading: string
        highlight: string
        tail: string
        items: { icon: string, title: string, description: string }[] // description is inline markdown
    }

    steps: {
        // The section's id, which the hero link jumps to. Defaults to 'how-it-works'; the
        // Tulip page keeps 'demo' so links to /integrations/tulip-connector/#demo still land.
        anchor?: string
        eyebrow: string
        heading: string
        highlight: string
        // A walkthrough video above the steps, e.g. the Tulip Edge device setup.
        video?: ConnectorPageContent['video']
        items: { title: string, description: string }[]
        // A line under the steps pointing to the vendor's own docs (opens in a new tab).
        note?: { text: string, link: { href: string, label: string } }
        cta: string
    }

    faq: { question: string, answer: string }[]

    closing: { heading: string, description: string }

    // FlowFuse has no partnership with most of these vendors: say whose marks they are.
    // Left out for partners such as Tulip.
    trademarks?: string
}
