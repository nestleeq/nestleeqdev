import { promises as fs } from 'node:fs'
import path from 'node:path'
import type { SiteData } from '#shared/types'

const REDIS_KEY = 'nestleeq:site'

declare global {
  // eslint-disable-next-line no-var
  var __nestleeqMemory: SiteData | undefined
  // eslint-disable-next-line no-var
  var __nestleeqQueue: Promise<unknown> | undefined
}

function redisConfig(): { url: string; token: string } | null {
  const config = useRuntimeConfig()
  const url =
    config.upstashUrl || process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || ''
  const token =
    config.upstashToken || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || ''
  return url && token ? { url: url.replace(/\/+$/, ''), token } : null
}

export function storageKind(): 'redis' | 'file' | 'memory' {
  if (redisConfig()) return 'redis'
  if (process.env.NODE_ENV !== 'production') return 'file'
  return 'memory'
}

function dataFile(): string {
  return path.join(process.cwd(), '.data', 'site.json')
}

async function readRedis(): Promise<SiteData | null> {
  const config = redisConfig()!
  const response = await fetch(`${config.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
    headers: { Authorization: `Bearer ${config.token}` },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Depolama okunamadı (${response.status})`)
  const json = (await response.json()) as { result: string | null }
  return json.result ? (JSON.parse(json.result) as SiteData) : null
}

async function writeRedis(data: SiteData): Promise<void> {
  const config = redisConfig()!
  const response = await fetch(`${config.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'text/plain',
    },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Depolama yazılamadı (${response.status})`)
}

async function readFile(): Promise<SiteData | null> {
  try {
    return JSON.parse(await fs.readFile(dataFile(), 'utf8')) as SiteData
  } catch {
    return null
  }
}

async function writeFile(data: SiteData): Promise<void> {
  const file = dataFile()
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8')
}

export async function getSiteData(): Promise<SiteData> {
  if (globalThis.__nestleeqMemory) return globalThis.__nestleeqMemory

  const kind = storageKind()
  let data: SiteData | null = null
  if (kind === 'redis') data = await readRedis()
  else if (kind === 'file') data = await readFile()

  globalThis.__nestleeqMemory = data ?? createSeedData()
  return globalThis.__nestleeqMemory
}

export async function saveSiteData(data: SiteData): Promise<void> {
  const kind = storageKind()
  if (kind === 'redis') await writeRedis(data)
  else if (kind === 'file') await writeFile(data)
  globalThis.__nestleeqMemory = data
}

/**
 * Serializes read-modify-write cycles so concurrent requests
 * don't overwrite each other's changes.
 */
export async function updateSiteData<T>(mutator: (data: SiteData) => T | Promise<T>): Promise<T> {
  const run = async (): Promise<T> => {
    const data = structuredClone(await getSiteData())
    const result = await mutator(data)
    await saveSiteData(data)
    return result
  }

  const previous = globalThis.__nestleeqQueue ?? Promise.resolve()
  const next = previous.then(run, run)
  globalThis.__nestleeqQueue = next.catch(() => undefined)
  return next
}
