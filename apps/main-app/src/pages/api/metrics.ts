import type { NextApiRequest, NextApiResponse } from 'next'

//type: Defines compile‑time shapes only.
// It does not exist at runtime. Used for Trend, Metric, and to describe what cache holds.
type Trend = 'up' | 'down'
type Metric = { category: string; total: number; trend: Trend }

const CATEGORIES = ['performance', 'reliability', 'security', 'usability', 'scalability'] as const

// Configurable knobs. Can use an environment file
const TTL_MS = Number(process.env.METRICS_TTL_MS ?? 10_000) // server-side in-memory cache

// Cahce for frequent reads (in-memory)
let cache:
    | {
    data: Metric[]
    expiresAt: number
}
    | null = null

//Promises/futures for async operations
const delay = (ms: number) => (ms > 0 ? new Promise(r => setTimeout(r, ms)) : Promise.resolve())

const generateMockMetrics = (): Metric[] =>
    CATEGORIES.map(category => ({
        category,
        total: Math.floor(Math.random() * 100) + 50,
        trend: Math.random() > 0.5 ? 'up' : 'down'
    }))

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

    await delay(800)

    const now = Date.now()
    let data: Metric[]

    if (cache && cache.expiresAt > now) {
        data = cache.data
    } else {
        data = generateMockMetrics()
        cache = { data, expiresAt: now + TTL_MS }
    }

    // Client/proxy caching hints (tune as needed)
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=5, stale-while-revalidate=30')
    res.status(200).json(data)
}
