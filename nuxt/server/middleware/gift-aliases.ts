import { giftAliasRedirect } from '../../lib/gift-aliases.mjs'

// Sends typed-from-memory spellings of the Gift of the Fix address to the page, see
// nuxt/lib/gift-aliases.mjs. None of them is a prerendered file, so each request for one
// reaches the function and passes through here.
export default defineEventHandler((event) => {
    const target = giftAliasRedirect(event.path)
    if (target) return sendRedirect(event, target, 301)
})
