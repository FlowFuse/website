// Sends the ways people type "the Gift of the Fix" from memory to the campaign page. Free
// of Nuxt imports so `node --test` runs it directly; the middleware in
// nuxt/server/middleware/gift-aliases.ts only issues the redirect.
//
// The address is read out in videos and emails, so people type it by ear: with or without
// "the", with dashes, underscores, spaces or nothing between the words, in any casing. A
// list of route rules can't cover that, and Nitro's route rules are case-sensitive, so
// /GiftOfTheFix would slip past one. Instead the first path segment is folded (lowercased,
// separators dropped) and compared against a few spellings.

export const GIFT_PAGE = '/gift-of-the-fix/'

// Folded forms that mean the campaign page.
const ALIASES = new Set([
    'giftofthefix',
    'thegiftofthefix',
    'giftoffix',
    'thegiftoffix',
    'giftfix',
    'gift',
    'thegift',
])

const decode = (segment) => {
    try {
        return decodeURIComponent(segment)
    } catch {
        return segment
    }
}

/**
 * @param {string} path the request path with any query, e.g. /GiftOfTheFix?utm_source=x
 * @returns {string | null} the redirect target with the query kept, e.g.
 *   /gift-of-the-fix/?utm_source=x, or null when the path is not an alias
 */
export function giftAliasRedirect (path) {
    const q = path.indexOf('?')
    const pathname = q === -1 ? path : path.slice(0, q)
    const query = q === -1 ? '' : path.slice(q)

    const segment = decode(pathname).replace(/^\/+|\/+$/g, '')
    // Only a single segment: /gift/<industry>/<use-case>/ are the real share pages.
    if (!segment || segment.includes('/')) return null
    // The page itself, at its own spelling, is served as it is.
    if (segment === 'gift-of-the-fix') return null

    const folded = segment.toLowerCase().replace(/[\s\-_.+]/g, '')
    return ALIASES.has(folded) ? GIFT_PAGE + query : null
}
