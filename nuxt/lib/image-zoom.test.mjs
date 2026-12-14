import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isZoomable, shouldZoom } from './image-zoom.mjs'

const nuxtDir = fileURLToPath(new URL('..', import.meta.url))

test('a bare {data-zoomable} attribute marks the image zoomable', () => {
    assert.equal(isZoomable({ 'data-zoomable': true }), true)
    assert.equal(isZoomable({ 'data-zoomable': '' }), true)
    assert.equal(isZoomable({ 'data-zoomable': 'true' }), true)
})

test('images without the attribute, or opted out of it, are not zoomable', () => {
    assert.equal(isZoomable({}), false)
    assert.equal(isZoomable(undefined), false)
    assert.equal(isZoomable({ class: 'x' }), false)
    assert.equal(isZoomable({ 'data-zoomable': false }), false)
    assert.equal(isZoomable({ 'data-zoomable': 'false' }), false)
})

test('an image inside a link is left to the link', () => {
    assert.equal(shouldZoom({ closest: sel => (sel === 'a' ? {} : null) }), false)
    assert.equal(shouldZoom({ closest: () => null }), true)
    assert.equal(shouldZoom(null), true)
})

test('ProseImg is the component that wires the zoom up', () => {
    const src = readFileSync(join(nuxtDir, 'components/content/ProseImg.vue'), 'utf8')
    assert.match(src, /image-zoom\.mjs/)
    assert.match(src, /inheritAttrs:\s*false/)
    // The attribute is forwarded to the rendered <img>, so it is still visible in the page markup.
    assert.match(src, /v-bind="\$attrs"/)
})

test('the content uses the attribute on markdown images, which ProseImg renders', () => {
    let marked = 0
    const walk = (dir) => {
        for (const name of readdirSync(dir)) {
            const path = join(dir, name)
            if (statSync(path).isDirectory()) walk(path)
            else if (name.endsWith('.md')) marked += (readFileSync(path, 'utf8').match(/!\[[^\]]*\]\([^)]*\)\{data-zoomable\}/g) || []).length
        }
    }
    walk(join(nuxtDir, 'content'))
    assert.ok(marked > 0, 'no content image carries {data-zoomable}')
})
