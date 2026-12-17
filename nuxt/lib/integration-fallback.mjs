import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { findFiles } from './find-files.mjs'

const DETAIL_LINK = /(?<=^|[\s("'`=]|flowfuse\.com)\/integrations\/((?:@[\w.-]+\/)?[\w.-]+)\//g
const SOURCE_EXTENSIONS = ['.md', '.yml', '.yaml', '.json', '.vue', '.ts']
const WORKSPACE_SOURCE_DIRS = ['content', 'content-guides', 'pages', 'components', 'data']

export function linkedIntegrationIds (text) {
    return [...text.matchAll(DETAIL_LINK)].map(match => match[1])
}

export function collectLinkedIntegrationIds ({ sourceDirs, pagesDir }) {
    const ownPages = new Set(
        existsSync(pagesDir) ? readdirSync(pagesDir).map(name => name.replace(/\.vue$/, '')) : []
    )
    const ids = new Set()
    for (const dir of sourceDirs.filter(existsSync)) {
        for (const file of findFiles(dir, SOURCE_EXTENSIONS)) {
            for (const id of linkedIntegrationIds(readFileSync(file, 'utf8'))) {
                if (!ownPages.has(id)) ids.add(id)
            }
        }
    }
    return [...ids].sort()
}

export function collectWorkspaceIntegrationIds (root = process.cwd()) {
    return collectLinkedIntegrationIds({
        sourceDirs: WORKSPACE_SOURCE_DIRS.map(dir => join(root, dir)),
        pagesDir: join(root, 'pages', 'integrations')
    })
}

export function fallbackCatalogueEntries (ids) {
    return ids.map(id => ({
        _id: id,
        name: id,
        description: '',
        categories: [],
        npmScope: null,
        downloads: { week: 0 },
        version: '',
        updatedAt: '',
        fallback: true
    }))
}

export async function catalogueOrFallback (fetchCatalogue, fallbackIds, warn = console.warn) {
    let reason
    try {
        const catalogue = await fetchCatalogue()
        if (catalogue.length > 0) return catalogue
        reason = 'returned no nodes'
    } catch (err) {
        reason = `failed: ${err instanceof Error ? err.message : err}`
    }
    let ids = []
    try {
        ids = fallbackIds()
    } catch (err) {
        reason += `, and scanning for linked integrations failed: ${err instanceof Error ? err.message : err}`
    }
    const entries = fallbackCatalogueEntries(ids)
    warn(`[integrations] catalogue ${reason}; building only the ${entries.length} integration page(s) the site links to`)
    return entries
}

export function exceedsFailureThreshold (results, threshold) {
    const real = results.filter(r => !r.node.fallback)
    if (real.length === 0) return false
    return real.filter(r => r.failed).length / real.length > threshold
}
