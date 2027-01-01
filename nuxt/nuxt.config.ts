import { readdirSync, statSync, readFileSync } from 'node:fs'
import { join, basename } from 'node:path'
import { parse as parseYaml } from 'yaml'
import remarkHandbookLinks from './utils/remark-handbook-links'
import remarkDocsLinks from './utils/remark-docs-links'
import remarkSiteLinks from './utils/remark-site-links'
import remarkInternalLinks from './utils/remark-internal-links'
import { BLOG_TAGS } from './composables/useBlogList'
import { redirects } from './redirects'
import { sitemapProblems } from './lib/sitemap-coverage.mjs'
import site from './data/site.json'
import { llmsSections, llmsSummary } from './data/llms'
import { INDUSTRIES as GIFT_INDUSTRIES, USE_CASES as GIFT_USE_CASES } from './lib/gift-of-the-fix'

// Collect all handbook routes from content files for SSG prerendering
function collectHandbookRoutes(dir: string, basePath: string): string[] {
    const routes: string[] = []
    for (const file of readdirSync(dir)) {
        const fullPath = join(dir, file)
        if (statSync(fullPath).isDirectory()) {
            routes.push(...collectHandbookRoutes(fullPath, `${basePath}/${file}`))
        } else if (file.endsWith('.md')) {
            const slug = basename(file, '.md')
            routes.push(slug === 'index' ? `${basePath}/` : `${basePath}/${slug}/`)
        }
    }
    return routes
}

// Same idea for changelog entries, plus the paginated listing (19 entries/page, newest first)
function collectChangelogRoutes(dir: string, basePath: string): { routes: string[], entryCount: number } {
    const routes: string[] = []
    let entryCount = 0
    for (const file of readdirSync(dir)) {
        const fullPath = join(dir, file)
        if (statSync(fullPath).isDirectory()) {
            const nested = collectChangelogRoutes(fullPath, `${basePath}/${file}`)
            routes.push(...nested.routes)
            entryCount += nested.entryCount
        } else if (file.endsWith('.md')) {
            entryCount += 1
            routes.push(`${basePath}/${basename(file, '.md')}/`)
        }
    }
    return { routes, entryCount }
}

// Webinars are one .md per file under nuxt/content/webinars/<year>/, sourced by the
// `webinars` collection, so their routes come from the tree rather than from a field.
//
// `<slug>/index.md` is the directory's own page, not a page called "index". One webinar is
// authored that way (2025/simplifying-opc-ua), because it shipped a flow export alongside
// its markdown, and naming that route wrong is a prerender 404 rather than a missing page.
//
// A year directory contributes no route of its own (there is no /webinars/2025/ page),
// while a webinar directory holding index.md does.
function collectWebinarRoutes(dir: string, basePath: string): string[] {
    const routes: string[] = []
    for (const file of readdirSync(dir)) {
        const fullPath = join(dir, file)
        if (statSync(fullPath).isDirectory()) {
            routes.push(...collectWebinarRoutes(fullPath, `${basePath}/${file}`))
        } else if (file.endsWith('.md')) {
            const slug = basename(file, '.md')
            routes.push(slug === 'index' ? `${basePath}/` : `${basePath}/${slug}/`)
        }
    }
    return routes
}

// A data collection whose every entry is a page, routed by its `slug` field.
function collectSlugRoutes (dir: string, basePath: string): string[] {
    return readEntries(dir).map(entry => `${basePath}/${entry.slug}/`)
}

function readEntries (dir: string): Array<Record<string, any>> {
    return readdirSync(dir)
        .filter(file => file.endsWith('.yml'))
        .map(file => parseYaml(readFileSync(join(dir, file), 'utf8')))
}

// The two operational use-cases render through pages/use-cases/[slug].vue, so their
// routes are not discoverable from the page tree. They are the entries carrying `values:`;
// the rest of the collection is listing metadata for pages that have their own .vue file.
function collectUseCaseRoutes (dir: string): string[] {
    return readdirSync(dir)
        .filter(file => file.endsWith('.yml'))
        .map(file => parseYaml(readFileSync(join(dir, file), 'utf8')))
        .filter(entry => Array.isArray(entry.values) && entry.values.length)
        .map(entry => `/use-cases/${entry.slug}/`)
}

// The product tier pages (/product/[tier]/) are a `data` collection (see content.config.ts),
// so their routes aren't discoverable from @nuxt/content page paths either. Derive them from
// each file's `tierId` field rather than the filename, since that's the field the page route
// actually queries on.
function collectProductRoutes (dir: string): string[] {
    const routes: string[] = []
    for (const file of readdirSync(dir)) {
        if (!file.endsWith('.yml')) continue
        const { tierId } = parseYaml(readFileSync(join(dir, file), 'utf8'))
        routes.push(`/product/${tierId}/`)
    }
    return routes
}

// Same idea as collectProductRoutes above, for customer stories (flat
// nuxt/content/customer-stories/ dir, see content.config.ts).
function collectStoryRoutes(dir: string): string[] {
    const routes = ['/customer-stories/']
    for (const file of readdirSync(dir)) {
        if (!file.endsWith('.md')) continue
        routes.push(`/customer-stories/${basename(file, '.md')}/`)
    }
    return routes
}

// Same idea for blog posts. Each entry also carries its `tags` so the 13 tag-listing
// pages (and their own pagination, 19 entries/page) can be sized correctly, and its
// `authors` so the /blog/author/{slug}/ pages can be enumerated.
function collectBlogFiles(dir: string, basePath: string): Array<{ route: string, tags: string[], authors: string[] }> {
    const results: Array<{ route: string, tags: string[], authors: string[] }> = []
    for (const file of readdirSync(dir)) {
        const fullPath = join(dir, file)
        if (statSync(fullPath).isDirectory()) {
            results.push(...collectBlogFiles(fullPath, `${basePath}/${file}`))
        } else if (file.endsWith('.md')) {
            const raw = readFileSync(fullPath, 'utf-8')
            const match = raw.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---/)
            const frontmatter = match ? (parseYaml(match[1]) || {}) : {}
            const date = frontmatter.date ? new Date(frontmatter.date) : new Date(0)
            if (date.getTime() > Date.now() && process.env.CONTEXT === 'production') continue
            results.push({ route: `${basePath}/${basename(file, '.md')}/`, tags: frontmatter.tags || [], authors: frontmatter.authors || [] })
        }
    }
    return results
}

// `authors` values that mean "no individual author" - they have no data file by design.
const ORG_AUTHOR_SLUGS = new Set(['-', 'FlowFuse', 'flowfuse', 'flowfuseteam'])

// Author pages are rendered by pages/blog/author/[slug].vue from nuxt/data/{team,guests}
// rather than from an @nuxt/content collection, so neither prerendering nor the sitemap
// can discover them - enumerate the authors who both have a data file and a published post.
function collectAuthorRoutes(blogFiles: Array<{ authors: string[] }>, dataDirs: string[]): string[] {
    const known = new Set(dataDirs.flatMap(dir => readdirSync(dir).filter(f => f.endsWith('.json')).map(f => basename(f, '.json'))))
    const withPosts = new Set(blogFiles.flatMap(f => f.authors))

    // Anything left is either a former team member or a typo - surface it in the build log.
    const missing = [...withPosts].filter(slug => !known.has(slug) && !ORG_AUTHOR_SLUGS.has(slug)).sort()
    if (missing.length) {
        console.warn(`[blog] ${missing.length} author slug(s) in blog frontmatter have no data file in nuxt/data/{team,guests}; these posts fall back to the "FlowFuse" byline and get no author page: ${missing.join(', ')}`)
    }

    return [...withPosts].filter(slug => known.has(slug)).sort().map(slug => `/blog/author/${slug}/`)
}

function paginatedListingRoutes(basePath: string, entryCount: number): string[] {
    const pageCount = Math.max(1, Math.ceil(entryCount / 19))
    return [`${basePath}/`, ...Array.from({ length: pageCount - 1 }, (_, i) => `${basePath}/${i + 2}/`)]
}

const blogFiles = collectBlogFiles(join(__dirname, 'content/blog'), '/blog')
const blogAuthorRoutes = collectAuthorRoutes(blogFiles, [join(__dirname, 'data/team'), join(__dirname, 'data/guests')])

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    devtools: { enabled: true },
    modules: ['@nuxt/ui', '@nuxt/content', '@nuxtjs/seo', 'nuxt-studio', '@nuxt/image', './modules/docs-source', './modules/blueprints-source', 'nuxt-llms'],

    // Captured at build time (Netlify sets CONTEXT during the build, but passes only URL,
    // SITE_NAME and SITE_ID to the deployed Function at runtime), then baked in via
    // runtimeConfig so nothing depends on a process.env read at request time. Under `public`
    // so the blog's scheduled-post check reads the same value everywhere it runs.
    runtimeConfig: {
        public: {
            isProductionContext: process.env.CONTEXT === 'production'
        }
    },

    css: ['~/assets/css/theme.css'],

    // Heebo is already loaded via the Google Fonts <link> in app.head.
    // @nuxt/fonts is a transitive dep of @nuxt/ui; disable all provider downloads
    // so it never fetches font files at build time (which exhausts Netlify's memory).
    fonts: { providers: { google: false, bunny: false, fontshare: false, adobe: false } },

    // Scans .vue/.md/.yml/etc for literal icon names (i-heroicons-x, i-lucide-x) so they're
    // pre-bundled client-side instead of falling back to a live Iconify API call during
    // prerender - the actual cause of the "[Icon] failed to load icon" warnings.
    //
    // globInclude repeats the scanner's own default (**/*.{vue,jsx,tsx,md,mdc,mdx,yml,yaml})
    // and adds a pattern for dotfiles: glob's `*` never matches a leading dot, so
    // nuxt/content/handbook/**/.navigation.yml (where each department's nav icon lives) is
    // otherwise invisible to the scan - those icons kept warning even with scan on.
    icon: {
        clientBundle: { scan: { globInclude: ['**/*.{vue,jsx,tsx,md,mdc,mdx,yml,yaml}', '**/.*.{yml,yaml}'] } },
        // Eight glyphs the landing pages use have no Heroicons equivalent: the UNS mark, the
        // layered cube, the pin pair, pulse, snowflake, target-view and the diagonal arrows.
        // As a collection they reach <UIcon> by name like any other icon, so the .yml content
        // names them the same way it names a Heroicon and no resolver component is needed.
        customCollections: [{ prefix: 'ff', dir: join(__dirname, 'assets/icons') }],
    },

    site: {
        url: site.baseURL,
        name: 'FlowFuse',
        description: site.messaging.subtitle,
        defaultLocale: 'en',
        trailingSlash: true,
    },

    // /llms.txt (https://llmstxt.org): one structured index of the public site for AI agents.
    // The curated sections (summary, about, products, use cases, connectors, industries, teams,
    // comparisons, resources) live in data/llms.ts and follow the homepage messaging. The
    // collection sections below are filled in by @nuxt/content from frontmatter titles and
    // descriptions. There is no /llms-full.txt: it redirects here (redirects.ts), and each
    // page's markdown is at /raw/<path>.md for agents that want the full text.
    // The handbook is deliberately excluded (internal company content) - see README.md.
    llms: {
        domain: site.baseURL,
        title: 'FlowFuse',
        description: llmsSummary,
        // /raw/<path>.md, the per-page markdown endpoint the collection links point at, is
        // served by @nuxt/content's own llms feature rather than by nuxt-llms, and it searches
        // every page-type collection by default. That included the handbook, so it is
        // excluded here as well as from the sections.
        contentRawMarkdown: {
            excludeCollections: ['handbook'],
        },

        sections: [
            ...llmsSections,
            {
                title: 'Customer stories',
                description: 'How manufacturers and asset operators run FlowFuse in production.',
                contentCollection: 'stories',
            },
            {
                title: 'Ebooks',
                description: 'Long-form guides on Node-RED and industrial applications.',
                contentCollection: 'ebooks',
            },
            {
                title: 'Whitepapers',
                description: 'Research and decision guides for industrial software.',
                contentCollection: 'whitepapers',
            },
            {
                title: 'Webinars',
                description: 'Live and on-demand sessions with the FlowFuse team and customers.',
                contentCollection: 'webinars',
            },
            {
                title: 'Documentation',
                description: 'Product documentation for FlowFuse Cloud and self-hosted FlowFuse, the Application Guide, and the Node-RED guide.',
                contentCollection: 'docs',
                contentFilters: [
                    { field: 'redirect', operator: 'IS NULL' },
                ],
            },
            // Blog and changelog come last: agents with a small context can stop before them.
            {
                title: 'Blog',
                description: 'Tutorials, industrial application guides and product news. Secondary: read as needed.',
                contentCollection: 'blog',
                // Future-dated posts are hidden on the site until their date, so keep them out
                // here too. Evaluated at build time, like the prerendered /llms.txt itself.
                contentFilters: [
                    { field: 'date', operator: '<=', value: new Date().toISOString() },
                ],
            },
            {
                title: 'Changelog',
                description: 'Release notes for the FlowFuse platform. Secondary: read as needed.',
                contentCollection: 'changelog',
                contentFilters: [
                    { field: 'date', operator: '<=', value: new Date().toISOString() },
                ],
            },
        ],
    },

    // @nuxtjs/seo 6 installs nuxt-ai-ready, which generates its own /llms.txt and
    // /llms-full.txt and replaced the ones above: a link-only index and an 18 MB dump that
    // included the handbook. Off, so nuxt-llms owns /llms.txt again.
    aiReady: {
        enabled: false,
    },

    ogImage: {
        zeroRuntime: true,
        // resvg's default (loadSystemFonts: true) scans and parses every installed system
        // font on every single render — measured at ~1.1-1.3s per image, over 2/3 of total
        // render time. Satori already embeds all glyphs as vector paths (embedFont: true,
        // the module default) before resvg ever sees the SVG, so resvg needs zero font
        // resolution of its own at rasterization time.
        resvgOptions: { font: { loadSystemFonts: false } },
        // Content-addressed (hash of component + props + module version), so a build cache
        // hit skips font-load/render-satori/render-resvg entirely and just returns the
        // cached bytes — only pages whose title/section actually changed pay to re-render.
        // A sibling of the font cache dir, not nested inside it: nuxt-og-image's own
        // build-cache pruning does a flat readdirSync+readFileSync over this directory,
        // which throws EISDIR if it also contains the font cache's fonts-ttf/ subdirectory.
        // netlify.toml/test.yml cache both directories under one cache step.
        buildCache: { base: 'node_modules/.cache/nuxt/.nuxt/cache/og-image-render' },
    },

    sitemap: {
        sources: [
            // Nuxt-native dynamic routes (integrations) that
            // @nuxtjs/seo's static-route auto-discovery can't see
            '/api/__sitemap__/dynamic-urls',
            // docs/changelog/blog/ebooks/whitepapers with lastmod/images -
            // see content-urls.get.ts for why this isn't done via a `sitemap` schema
            // field on the collections instead.
            '/api/__sitemap__/content-urls',
        ],
        urls: [
            ...blogAuthorRoutes.map(loc => ({ loc, priority: 0.6 })),
            // /vs/<slug>/ is one [slug].vue over a `data` collection, so the module's
            // static-route discovery cannot see it and content-urls.get.ts cannot either
            // (it keys on `path`, which a data collection has no equivalent of), so without
            // this the three pages are missing from the sitemap.
            ...collectSlugRoutes(join(__dirname, 'content/vs'), '/vs').map(loc => ({ loc })),
            // /industries/<slug>/ is one [slug].vue over a `data` collection, so the
            // module's static-route discovery cannot see it, and content-urls.get.ts cannot
            // either (it keys on `path`, which a data collection has no equivalent of).
            // Without this the seven pages are missing from the sitemap.
            // /industries/automotive/ has its own .vue file, so that one is discovered normally.
            ...collectSlugRoutes(join(__dirname, 'content/industries-legacy'), '/industries').map(loc => ({ loc })),
            // /landing/<slug>/ is one [slug].vue over a `data` collection, so the module's
            // static-route discovery cannot see it, and content-urls.get.ts cannot either
            // (it keys on `path`, which a data collection has no equivalent of). Without
            // this they are missing from the sitemap. `skipIndex` entries stay out, as they
            // are noindex.
            ...readEntries(join(__dirname, 'content/landing'))
                .filter(entry => !entry.skipIndex)
                .map(entry => ({ loc: `/landing/${entry.slug}/` })),
            // The two operational use-cases render through pages/use-cases/[slug].vue over a
            // `data` collection, so the module's static-route discovery cannot see them, and
            // content-urls.get.ts cannot either (it keys on `path`, which a data collection
            // has no equivalent of). Without this they are missing from the sitemap. The six
            // architecture pages have their own .vue files and are discovered normally.
            ...collectUseCaseRoutes(join(__dirname, 'content/use-cases')).map(loc => ({ loc })),
        ],
        // /handbook is noindex (see routeRules), so it stays out of the sitemap too.
        exclude: ['/_studio/**', '/api/**', '/handbook', '/handbook/**', '/gift/**'],
    },

    robots: {
        groups: [
            { userAgent: ['*'], allow: ['/'] },
            { userAgent: ['Algolia Crawler'], allow: ['/'] },
        ],
        sitemap: [`${site.baseURL}/sitemap.xml`],
    },

    linkChecker: {
        failOnError: true,
        // trailing-slash: every URL on this site ends in one, by design (site.trailingSlash)
        // no-error-response: skipped while 11ty pages were absent from this build's output;
        // not re-checked since they all moved to Nuxt
        skipInspections: ['trailing-slash', 'no-error-response'],
        // By default the module re-inspects every prerendered page once the build finishes,
        // and that pass has grown with the page count: 4m34s over 251 routes on 28 Jul,
        // 10m10s over 563 on 30 Jul, 19m15s over 2363 now, which is most of a 24m CI job.
        // What it buys us there is small. Only three of its inspections are error scope, and
        // no-error-response is already skipped above, leaving missing-hash and no-javascript;
        // everything else is a warning that no ruleset gates on. The CI build workflow also
        // runs hyperlink with --check-anchors over the built nuxt/dist tree in well under a
        // second, and that already covers broken links and anchors. Switching this off keeps
        // the module's dev-time and devtools checking, it only drops the build-time pass.
        runOnBuild: false,
    },

    // @nuxt/content generates import statements for remark plugin keys.
    // These aliases make them resolvable in the Vite bundle context.
    alias: {
        'handbook-links': join(__dirname, 'utils/remark-handbook-links'),
        'docs-links': join(__dirname, 'utils/remark-docs-links'),
    },

    app: {
        head: {
            // nuxt-seo-utils' default title template is `%s %separator %siteName`; the
            // separator defaults to '|' if unset. This makes every page's <title>/og:title
            // "{page title} | FlowFuse" without each page having to append the brand itself.
            templateParams: { separator: '|' },
            link: [
                { rel: 'stylesheet', href: '/css/style.css' },
                { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
                { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
                { rel: 'preload', as: 'style', href: 'https://fonts.googleapis.com/css2?family=Heebo:wght@100..900&display=swap' },
                { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
                { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
                { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
                { rel: 'mask-icon', href: '/safari-pinned-tab.svg', color: '#aa4444' },
            ],
            noscript: [
                { innerHTML: '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@100..900&display=swap">' },
            ],
            meta: [
                { name: 'msapplication-TileColor', content: '#00aba9' },
                { name: 'theme-color', content: '#ffffff' },
                { name: 'google-site-verification', content: 'KQ654UVVaVEEdt8WzyAWmMFW5CwTW9gNp6LdZOiYiAc' },
            ],
            script: [
                // Script-inserted so these stylesheets don't block first paint.
                {
                    textContent: "(function(){var s=document.currentScript;function add(h,i){var l=document.createElement('link');l.rel='stylesheet';l.href=h;if(i){l.integrity=i;l.crossOrigin='anonymous'}s.parentNode.insertBefore(l,s)}add('https://fonts.googleapis.com/css2?family=Heebo:wght@100..900&display=swap');add('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css','sha384-nB0miv6/jRmo5UMMR1wu3Gz6NLsoTkbqJghGIsx//Rlm+ZU03BU6SQNC66uf4l5+')})()",
                    tagPriority: 'critical',
                },
                // Studio's GitHub sign-in comes back to /__nuxt_studio/auth/github with
                // ?code=&iss=&state=, and that handler finishes by redirecting to the page you
                // asked to edit. This host appends the request's own query string to every
                // relative redirect Location (/_studio?zzz=1 already arrives at
                // /__nuxt_studio/auth/github?zzz=1), so those three land on the page URL too.
                // Sign-in has completed by then and nothing reads them, but they leave a spent
                // authorization code in the URL bar and in browser history, and `state` is
                // unique per sign-in, so every landing also reports its own $current_url to
                // PostHog (init has no property denylist) instead of the page's real URL.
                //
                // Inline and in <head> on purpose: it has to run before the PostHog snippet,
                // which is appended at the end of <body> (nuxt/server/plugins/analytics.ts),
                // and before Nuxt boots so the router starts from the cleaned URL. `iss` is
                // GitHub's own issuer, so this only fires on a GitHub OAuth callback landing.
                {
                    textContent: "(function(){try{var u=new URL(location.href),p=u.searchParams;if(!p.get('code')||p.get('iss')!=='https://github.com/login/oauth')return;p.delete('code');p.delete('state');p.delete('iss');var q=p.toString();history.replaceState(history.state,'',u.pathname+(q?'?'+q:'')+u.hash)}catch(e){}})()",
                },
                // Explicit nav-click tracking. Served straight from nuxt/public/js/.
                { src: '/js/nav-tracking.js', defer: true },
                // Opens sign-up in a small popup window on desktop/tablet.
                { src: '/js/signup-popup.js', defer: true },
            ]
        }
    },

    image: {
        // The Netlify image provider proxies through a Netlify Image CDN function that only
        // exists on deployed/Netlify-run infra, so it 404s under plain `nuxt dev`. Fall back to
        // the passthrough provider outside production builds, or when SKIP_IMAGES is set.
        provider: (process.env.NODE_ENV !== 'production' || process.env.SKIP_IMAGES === 'true') ? 'none' : 'netlify',
        // ProseImg's zoom overlay always uses `none`, and only providers named here are bundled.
        none: {},
        domains: ['flowfuse.com', 'www.flowfuse.com'],
        quality: 80,
    },

    routeRules: {
        '/terms': { robots: false },
        '/privacy-policy': { robots: false },
        '/subprocessors': { robots: false },
        '/thank-you/**': { robots: false },
        // The handbook is internal company content, not something we want ranking in
        // search. @nuxtjs/robots turns this into a `noindex, follow` meta tag and
        // X-Robots-Tag header on every handbook page: the pages stay out of results, but
        // links from them into docs and the blog still count. Crawlers must still be
        // allowed to fetch these pages (no robots.txt Disallow), or they never see the
        // noindex and keep old URLs indexed. The handbook is also left out of the
        // sitemap (content-urls.get.ts) and llms.txt.
        '/handbook': { robots: 'noindex, follow' },
        '/handbook/**': { robots: 'noindex, follow' },
        // Social share links for the Gift of the Fix: thirty copies of one page, each with
        // its own preview card. They point their canonical at /gift-of-the-fix/.
        '/gift/**': { robots: 'noindex, follow' },
        ...redirects,
    },

    nitro: {
        preset: 'netlify',
        // sanitize-html is CommonJS but depends on htmlparser2 ^12, which is ESM-only
        // ("type": "module", main ./dist/index.js). Left external, Nitro require()s it from
        // /var/task/node_modules in the deployed function, and require() of an ES module only
        // works on Node >= 22.12 - which is why sanitize-html declares engines node >=22.12.0.
        // The Lambda runtime under this site is older than that, so the require threw
        // ERR_REQUIRE_ESM at module load. server/utils is auto-imported by Nitro, so that one
        // throw took down every route the fallback function serves: robots.txt, /api/*, and
        // every 404, all returning 502. Inlining it makes rollup resolve htmlparser2 at build
        // time, so the function no longer require()s ESM and this holds on any runtime.
        // The runtime version itself is a Netlify site setting (AWS_LAMBDA_JS_RUNTIME); it
        // cannot be set from netlify.toml, so it is not fixable here.
        externals: {
            inline: ['sanitize-html']
        },
        // Nitro emits a .mjs.map next to every server chunk, so the Netlify functions bundle
        // ships one map file per chunk. Skipping them keeps the bundle smaller and the
        // server build a little shorter. The cost is that a server-side stack trace in the
        // function logs no longer resolves back to the original source.
        sourceMap: false,
        serverAssets: [
            {
                baseName: 'analytics',
                // Nitro resolves this dir against nitro.srcDir (Nuxt's serverDir, i.e. nuxt/server),
                // not against the nuxt/ root.
                dir: 'assets/analytics'
            },
            {
                baseName: 'team',
                dir: '../data/team'
            },
            {
                baseName: 'guests',
                dir: '../data/guests'
            }
        ],
        prerender: {
            routes: (() => {
                // The changelog listing is a single page now (grouped by release, revealed
                // as you scroll), so there are no /changelog/<n>/ pages to enumerate.
                const changelog = collectChangelogRoutes(join(__dirname, 'content/changelog'), '/changelog')

                const blogListingRoutes = paginatedListingRoutes('/blog', blogFiles.length)
                const blogTagRoutes = BLOG_TAGS.flatMap(tag =>
                    paginatedListingRoutes(`/blog/${tag}`, blogFiles.filter(f => f.tags.includes(tag)).length)
                )

                return [
                    '/terms',
                    '/privacy-policy',
                    '/subprocessors',
                    '/integrations',
                    '/integrations/opcua',
                    '/integrations/tulip-connector',
                    '/integrations/opcenter-connect',
                    '/integrations/aveva-connect',
                    '/integrations/sap-production-connector',
                    '/integrations/sap-connector',
                    '/integrations/ignition-module',
                    '/pricing',
                    '/resources/roi-calculator',
                    '/product',
                    '/pricing/request-quote/',
                    // The homepage itself: nothing links to it that the crawler starts from.
                    '/',
                    // The platform pages are .vue files with no listing to crawl from.
                    '/platform/security/',
                    '/platform/device-agent/',
                    '/platform/why-flowfuse/',
                    '/platform/dashboard/',
                    // The event pages are .vue files with no listing to crawl from.
                    '/events/proveit-2026/',
                    '/events/hannover-messe-2026/',
                    '/events/hannover-messe-2025/',
                    // /industries/ plus the remaining entries served by
                    // pages/industries/[slug].vue. /industries/automotive/ is its own .vue
                    // file, so Nuxt finds that itself.
                    '/industries/',
                    // The two campaign pages with their own layout are .vue files, linked only from off-site campaigns.
                    '/landing/plc/',
                    '/landing/factory-efficiency/',
                    // The partner pages are .vue files; only the listing is linked from the nav.
                    '/partners/',
                    '/partners/certify-hardware/',
                    '/partners/ctrlx/',
                    '/partners/referral-sign-up/',
                    // The six architecture pages are .vue files with no listing that links to them all, so the crawler never reaches them.
                    '/use-cases/data-integration/',
                    '/use-cases/remote-device-management/',
                    '/use-cases/it-ot-middleware/',
                    '/use-cases/mes/',
                    '/use-cases/scada/',
                    '/use-cases/uns/',
                    // crawlLinks is off, so a .vue page is prerendered only if it is listed here.
                    // Without this /ai is missing from nuxt/dist and every link to it breaks.
                    '/ai',
                    // Where the retired free trial's links now land (CtaSignUp, and the
                    // /sign-up/ style redirects); missing here, every one of them is a 404.
                    '/build-with-us/',
                    // The Gift of the Fix (December campaign) and its social share pages, one per
                    // industry and use case. Preview images are made at build time
                    // (ogImage.zeroRuntime), so a share page only has its card if it is listed here.
                    '/gift-of-the-fix/',
                    ...GIFT_INDUSTRIES.flatMap(i => GIFT_USE_CASES.map(u => `/gift/${i.key}/${u.key}/`)),
                    '/industries/automotive',
                    '/industries/industrial-machinery',
                    '/industries/building-materials',
                    '/industries/energy-utilities',
                    '/industries/aviation-aerospace',
                    ...collectSlugRoutes(join(__dirname, 'content/industries-legacy'), '/industries'),
                    ...collectProductRoutes(join(__dirname, 'content/products')),
                    '/webinars/',
                    ...collectWebinarRoutes(join(__dirname, 'content/webinars'), '/webinars'),

                    ...collectSlugRoutes(join(__dirname, 'content/vs'), '/vs'),

                    '/node-red/',

                    '/about/',

                    '/teams/manufacturing-operations/',
                    '/teams/automation-controls/',
                    '/teams/maintenance-reliability/',
                    '/teams/digital-transformation/',

                    ...collectSlugRoutes(join(__dirname, 'content/landing'), '/landing'),

                    // /use-cases/ plus the two entries served by pages/use-cases/[slug].vue.
                    // The six architecture pages are their own .vue files, so Nuxt finds
                    // those itself; only the dynamic route needs enumerating.
                    '/use-cases/',
                    ...collectUseCaseRoutes(join(__dirname, 'content/use-cases')),
                    // Without this, @nuxtjs/sitemap only bakes /sitemap.xml statically when
                    // isNuxtGenerate() is true, which checks for nitro.static/preset "static" -
                    // the netlify preset here is hybrid (prerendered pages + a fallback
                    // function), so it doesn't qualify and /sitemap.xml gets served live by
                    // that function instead. There, /var/task has no `git` binary, so every
                    // git-derived lastmod (handbook/changelog/blog/ebooks/whitepapers, see
                    // content-urls.get.ts) silently resolves to undefined. Explicitly listing
                    // it here bakes it at build time instead, inside the git checkout.
                    '/sitemap.xml',
                    // Same hybrid-preset gate as /sitemap.xml above: @nuxtjs/robots only
                    // writes robots.txt to nuxt/dist when isNuxtGenerate() is true, so on the
                    // netlify preset it was served live by the fallback function instead. Any
                    // fault in that function therefore turned robots.txt into a 5xx, and
                    // Google reads a 5xx on robots.txt as "crawl nothing" for the first ~12h.
                    // Listing it here makes it a static file, independent of the function.
                    '/robots.txt',
                    '/contact-us',
                    '/book-demo',
                    '/support',
                    '/dashboard/tags-and-canvas-feedback',
                    '/trial-feedback',
                    '/ebooks/beginner-guide-to-a-professional-nodered/',
                    '/ebooks/ultimate-guide-to-building-applications-with-flowfuse-dashboard-for-node-red/',
                    '/whitepaper/uns-decoupling-data-producers-and-consumers/',
                    '/whitepaper/open-source-software-for-manufacturing/',
                    '/whitepaper/accelerating-innovation-in-manufacturing-with-flowfuse/',
                    '/whitepaper/accelerating-industrial-innovation-with-low-code-platforms/',
                    '/whitepaper/build-vs-buy-decision-framework/',
                    '/resources/publications/',
                    '/changelog/index.xml',
                    '/changelog/',
                    ...changelog.routes,
                    '/blog/index.xml',
                    ...blogListingRoutes,
                    ...blogTagRoutes,
                    ...blogFiles.map(f => f.route),
                    ...blogAuthorRoutes,
                    ...collectHandbookRoutes(join(__dirname, 'content/handbook'), '/handbook'),
                    ...collectStoryRoutes(join(__dirname, 'content/customer-stories')),
                ]
            })(),
            crawlLinks: false,
            // Nitro renders one route at a time by default, which serialises much the
            // longest phase of the build. A sizeable share of that phase is fixed per-route
            // overhead rather than render work, and that part overlaps away as soon as
            // several routes render at once. Matched to the vCPU count on GitHub's standard
            // runner. Raising it further trades peak memory for wall time.
            concurrency: 4
        }
    },

    hooks: {
        // Don't prefetch other pages' chunks on load.
        'build:manifest' (manifest) {
            for (const chunk of Object.values(manifest)) chunk.prefetch = false
        },
        // `meta` is reserved by @nuxt/content - it holds the <!--more--> excerpt - so a
        // collection that declares its own `meta` schema field silently loses everything
        // under it. These collections' frontmatter still writes "meta:", so rewrite the key
        // to "structuredData:" before parsing rather than editing hundreds of content files.
        'content:file:beforeParse' ({ file, collection }) {
            if (!['blog', 'webinars', 'docs'].includes(collection.name)) return
            file.body = file.body.replace(
                /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*/,
                (block) => block.replace(/^meta:[ \t]*\r?$/m, 'structuredData:')
            )
        },
        // Enumerate /integrations/{id}/ routes at config-time so SSG prerenders them.
        // Can't use Nuxt's $fetch here — it only exists at nitro runtime.
        async 'nitro:config' (nitroConfig: import('nitropack').NitroConfig) {
            if (nitroConfig.dev) return
            const { buildEnrichedIntegrations } = await import('./server/utils/integrations-enrich')
            const integrations = await buildEnrichedIntegrations()
            if (integrations.length === 0) {
                console.warn('[nuxt] integrations enumeration returned 0 nodes — no /integrations/{id}/ pages will be prerendered')
                return
            }
            const routes = integrations.map(node => `/integrations/${node._id}/`)
            nitroConfig.prerender = nitroConfig.prerender || {}
            nitroConfig.prerender.routes = [...new Set([...(nitroConfig.prerender.routes || []), ...routes])]
            console.log(`[nuxt] enumerated ${routes.length} /integrations/{id}/ routes for prerender`)
        },
        // Fail the build when /sitemap.xml comes out missing a content section, or with no
        // dates on a section that takes them from git. Neither fails it otherwise; see
        // lib/sitemap-coverage.mjs. @nuxtjs/sitemap renders the file itself once
        // prerendering is done, outside the route loop that prerender:generate sees, and
        // hands it over here. A throw from this hook fails the build.
        'sitemap:prerender:done' ({ sitemaps }) {
            const problems = sitemaps
                .filter(sitemap => sitemap.name === '/sitemap.xml')
                .flatMap(sitemap => sitemapProblems(sitemap.content))
            if (problems.length) throw new Error(`[sitemap] ${problems.join('; ')}`)
        }
    },

    studio: {
        route: '/_studio',
        repository: {
            provider: 'github',
            owner: 'FlowFuse',
            repo: 'website',
            branch: 'main',
            branchStrategy: 'feature-branch',
            // The Nuxt app is the `nuxt` npm workspace inside the website repo, not the repo
            // root, so @nuxt/content's `content/handbook/...` paths need this prefix to match
            // the real path Studio commits to via the GitHub Contents API.
            rootDir: 'nuxt',
        }
    },

    content: {
        build: {
            markdown: {
                toc: {
                    depth: 4,
                    searchDepth: 4,
                },
                remarkPlugins: {
                    'internal-links': { instance: remarkInternalLinks },
                    'site-links': { instance: remarkSiteLinks },
                    'handbook-links': { instance: remarkHandbookLinks },
                    'docs-links': { instance: remarkDocsLinks },
                    'remark-math': {},
                },
                rehypePlugins: {
                    'rehype-katex': {},
                },
            },
        },
    },

    vue: {
        compilerOptions: {
            // lite-youtube-embed is a web component loaded client-side by LiteYoutube.vue,
            // not a Vue component - stop Vue from warning about an unresolved <lite-youtube>.
            isCustomElement: (tag) => tag === 'lite-youtube',
        },
    },

    vite: {
        optimizeDeps: {
            include: [
                '@vue/devtools-core',
                '@vue/devtools-kit',
            ],
        },
    },
    
    ui: {
        // Dark mode isn't implemented across the site yet. Disabling the color-mode
        // module here (rather than just setting a light `colorMode` preference) is
        // what actually stops Nuxt UI from switching to dark for visitors whose OS
        // prefers it — see https://ui.nuxt.com/docs/getting-started/integrations/color-mode/nuxt#configuration
        colorMode: false,
        theme: {
            colors: ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'highlight']
        }
    },
})
