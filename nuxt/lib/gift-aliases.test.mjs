import { test } from 'node:test'
import assert from 'node:assert/strict'

import { giftAliasRedirect, GIFT_PAGE } from './gift-aliases.mjs'

test('spellings people type from memory land on the page', () => {
    for (const path of [
        '/giftofthefix', '/giftofthefix/', '/thegiftofthefix', '/the-gift-of-the-fix/',
        '/GiftOfTheFix', '/TheGiftOfTheFix/', '/Gift-Of-The-Fix', '/GIFT-OF-THE-FIX/',
        '/gift_of_the_fix', '/the_gift_of_the_fix/', '/gift%20of%20the%20fix', '/the gift of the fix',
        '/giftoffix', '/gift-of-fix/', '/giftfix', '/gift-fix', '/gift', '/gift/', '/thegift', '/the-gift/',
    ]) assert.equal(giftAliasRedirect(path), GIFT_PAGE, path)
})

test('the query string is kept, so tracked links keep their UTM parameters', () => {
    assert.equal(giftAliasRedirect('/giftofthefix?utm_source=sendspark&utm_medium=video'), '/gift-of-the-fix/?utm_source=sendspark&utm_medium=video')
})

test('the page itself and its share pages are left alone', () => {
    for (const path of ['/gift-of-the-fix', '/gift-of-the-fix/', '/gift-of-the-fix/?utm_source=x', '/gift/automotive/cnc-machining/', '/gift/automotive/'])
        assert.equal(giftAliasRedirect(path), null, path)
})

test('other pages are left alone', () => {
    for (const path of ['/', '/pricing/', '/gifts/', '/blog/gift-of-the-fix/', '/fix/', '/giftofthefixes/', '/%E0%A4%A'])
        assert.equal(giftAliasRedirect(path), null, path)
})
