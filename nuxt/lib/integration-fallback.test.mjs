import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { linkedIntegrationIds, collectLinkedIntegrationIds, fallbackCatalogueEntries, catalogueOrFallback, exceedsFailureThreshold, collectWorkspaceIntegrationIds } from './integration-fallback.mjs'

test('ids come from markdown and absolute links to detail pages', () => {
    const text = [
        'See [Modbus](/integrations/node-red-contrib-modbus/) and',
        '[Influx](https://flowfuse.com/integrations/node-red-contrib-influxdb/#overview).',
        'Scoped: [dash](/integrations/@flowfuse/node-red-dashboard/).'
    ].join('\n')
    assert.deepEqual(linkedIntegrationIds(text), [
        'node-red-contrib-modbus',
        'node-red-contrib-influxdb',
        '@flowfuse/node-red-dashboard'
    ])
})

test('asset paths under another folder are not detail pages', () => {
    const text = "image: { src: '/images/integrations/tulip/edge.png' } https://flowfuse.com/images/integrations/tulip/x.png"
    assert.deepEqual(linkedIntegrationIds(text), [])
})

test('template interpolations are not ids', () => {
    assert.deepEqual(linkedIntegrationIds('`/integrations/${props.node._id}/`'), [])
})

test('links to the listing page are not detail pages', () => {
    const text = '[all](/integrations/) [certified](/integrations/?certified=1) [hash](/integrations/#top)'
    assert.deepEqual(linkedIntegrationIds(text), [])
})

function tree (t) {
    const root = mkdtempSync(join(tmpdir(), 'integration-fallback-'))
    t.after(() => rmSync(root, { recursive: true, force: true }))
    const content = join(root, 'content')
    const pages = join(root, 'pages')
    mkdirSync(join(content, 'blog', '2025'), { recursive: true })
    mkdirSync(pages)
    writeFileSync(join(content, 'blog', '2025', 'a.md'), '[m](/integrations/node-red-contrib-modbus/) [o](/integrations/opcua/)')
    writeFileSync(join(content, 'b.md'), '[m](/integrations/node-red-contrib-modbus/) [i](/integrations/node-red-contrib-influxdb/)')
    writeFileSync(join(content, 'c.yml'), 'href: /integrations/node-red-contrib-s7/')
    writeFileSync(join(content, 'image.png'), '/integrations/not-a-link/')
    for (const name of ['index.vue', '[...id].vue', 'opcua.vue']) writeFileSync(join(pages, name), '')
    const components = join(root, 'components')
    mkdirSync(components)
    writeFileSync(join(components, 'Scada.vue'), '<a href="/integrations/node-red-contrib-opcua-server/">x</a>')
    return { content, pages, components, root }
}

test('collecting walks every source tree once per id and skips pages that have their own file', (t) => {
    const { content, pages, components } = tree(t)
    assert.deepEqual(collectLinkedIntegrationIds({ sourceDirs: [content, components], pagesDir: pages }), [
        'node-red-contrib-influxdb',
        'node-red-contrib-modbus',
        'node-red-contrib-opcua-server',
        'node-red-contrib-s7'
    ])
})

test('a missing source directory yields no ids rather than throwing', (t) => {
    const { root, content, pages } = tree(t)
    assert.deepEqual(collectLinkedIntegrationIds({ sourceDirs: [join(root, 'nope')], pagesDir: join(root, 'nope') }), [])
    assert.equal(collectLinkedIntegrationIds({ sourceDirs: [join(root, 'nope'), content], pagesDir: pages }).length, 3)
})

test('a workspace scan reads the nuxt source folders and skips its integration page files', (t) => {
    const root = mkdtempSync(join(tmpdir(), 'integration-fallback-'))
    t.after(() => rmSync(root, { recursive: true, force: true }))
    for (const dir of ['content', 'content-guides', 'pages/integrations', 'components', 'data', 'node_modules/x']) {
        mkdirSync(join(root, dir), { recursive: true })
    }
    writeFileSync(join(root, 'content', 'a.md'), '[a](/integrations/from-content/)')
    writeFileSync(join(root, 'content-guides', 'b.md'), '[b](/integrations/from-guides/)')
    writeFileSync(join(root, 'components', 'C.vue'), '<a href="/integrations/from-components/">')
    writeFileSync(join(root, 'data', 'd.ts'), "href: '/integrations/from-data/'")
    writeFileSync(join(root, 'pages', 'p.vue'), '<a href="/integrations/own-page/">')
    writeFileSync(join(root, 'pages', 'integrations', 'own-page.vue'), '')
    writeFileSync(join(root, 'node_modules', 'x', 'e.md'), '[e](/integrations/from-dependency/)')
    assert.deepEqual(collectWorkspaceIntegrationIds(root), [
        'from-components',
        'from-content',
        'from-data',
        'from-guides'
    ])
})

test('fallback entries carry the id and render-safe defaults', () => {
    assert.deepEqual(fallbackCatalogueEntries(['node-red-contrib-modbus']), [{
        _id: 'node-red-contrib-modbus',
        name: 'node-red-contrib-modbus',
        description: '',
        categories: [],
        npmScope: null,
        downloads: { week: 0 },
        version: '',
        updatedAt: '',
        fallback: true
    }])
})

const LIVE = [{ _id: 'node-red-contrib-live' }]
const quiet = () => {}

test('a catalogue with nodes is used as-is and the fallback is never read', async () => {
    const result = await catalogueOrFallback(async () => LIVE, () => { throw new Error('read') }, quiet)
    assert.deepEqual(result, LIVE)
})

test('an empty catalogue falls back to the linked ids and warns', async () => {
    const warnings = []
    const result = await catalogueOrFallback(async () => [], () => ['node-red-contrib-modbus'], m => warnings.push(m))
    assert.deepEqual(result.map(n => n._id), ['node-red-contrib-modbus'])
    assert.equal(warnings.length, 1)
})

test('a failed catalogue fetch falls back instead of throwing', async () => {
    const warnings = []
    const result = await catalogueOrFallback(async () => { throw new Error('ECONNREFUSED') }, () => ['node-red-contrib-influxdb'], m => warnings.push(m))
    assert.deepEqual(result.map(n => n._id), ['node-red-contrib-influxdb'])
    assert.match(warnings[0], /ECONNREFUSED/)
})

test('a scan that throws falls back to no pages instead of failing the build', async () => {
    const warnings = []
    const result = await catalogueOrFallback(async () => [], () => { throw new Error('EACCES') }, m => warnings.push(m))
    assert.deepEqual(result, [])
    assert.match(warnings.join(' '), /EACCES/)
})

const real = (failed) => ({ node: { _id: 'real' }, failed })
const stub = (failed) => ({ node: { _id: 'stub', fallback: true }, failed })

test('failed fallback nodes never trip the enrichment threshold', () => {
    assert.equal(exceedsFailureThreshold([stub(true), stub(false)], 0.25), false)
    assert.equal(exceedsFailureThreshold([stub(true), stub(true)], 0.25), false)
})

test('real catalogue nodes still trip the threshold above the limit only', () => {
    assert.equal(exceedsFailureThreshold([real(true), real(false)], 0.25), true)
    assert.equal(exceedsFailureThreshold([real(true), real(false), real(false), real(false)], 0.25), false)
})

test('an empty result set does not trip the threshold', () => {
    assert.equal(exceedsFailureThreshold([], 0.25), false)
})
