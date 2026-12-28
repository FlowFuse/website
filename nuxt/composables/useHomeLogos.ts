// Logo filenames for the social-proof carousel, mirroring the `homeLogos`
// Eleventy collection. Uses import.meta.glob (like useTeam.ts) instead of a
// runtime readdirSync, which fails once deployed (nuxt/public/ is not in the function bundle).
const logoModules = import.meta.glob('../public/images/home-logos/*.{png,svg}')

const logoFiles = Object.keys(logoModules).map(path => path.split('/').pop() as string)

// Newest customers lead the carousel in this order; the rest are shuffled after them.
// Only add a logo here once the customer has agreed to logo use.
const FEATURED_LOGOS = [
    'jabil-logo.svg',
    'cargill-logo.png',
    'ensign-energy-logo.png',
    'hoffman-innovateit-logo.png',
    'secorp-industries-logo.png',
]

function shuffle<T>(array: T[]): T[] {
    const copy = [...array]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
}

export function useHomeLogos(): string[] {
    const featured = FEATURED_LOGOS.filter(file => logoFiles.includes(file))
    const rest = shuffle(logoFiles.filter(file => !featured.includes(file)))
    return [...featured, ...rest].map(file => `/images/home-logos/${file}`)
}
