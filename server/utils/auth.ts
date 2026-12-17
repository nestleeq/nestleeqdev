import { createHmac, timingSafeEqual, randomUUID, createHash } from 'node:crypto'
import type { H3Event } from 'h3'

const COOKIE_NAME = 'nestleeq_admin'
const DEFAULT_SECRET = 'dev-only-secret-change-me'
const SESSION_DAYS = 7

let ephemeralSecret: string | undefined

function getSecret(): string {
  const config = useRuntimeConfig()
  if (config.sessionSecret && config.sessionSecret !== DEFAULT_SECRET) {
    return config.sessionSecret
  }
  if (process.env.NODE_ENV !== 'production') {
    return DEFAULT_SECRET
  }
  ephemeralSecret ||= randomUUID() + randomUUID()
  return ephemeralSecret
}

function sign(payload: string): string {
  return createHmac('sha256', getSecret()).update(payload).digest('base64url')
}

export function newId(prefix = ''): string {
  return `${prefix}${randomUUID().replace(/-/g, '').slice(0, 12)}`
}

export function safeEqual(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest()
  const hb = createHash('sha256').update(b).digest()
  return timingSafeEqual(ha, hb)
}

export function createSessionToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: username, exp: Date.now() + SESSION_DAYS * 86_400_000 }),
  ).toString('base64url')
  return `${payload}.${sign(payload)}`
}

export function verifySessionToken(token?: string | null): { sub: string } | null {
  if (!token) return null
  const [payload, signature] = token.split('.')
  if (!payload || !signature) return null

  const expected = sign(payload)
  const given = Buffer.from(signature)
  const wanted = Buffer.from(expected)
  if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) return null

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString()) as {
      sub?: string
      exp?: number
    }
    if (!data.sub || typeof data.exp !== 'number' || data.exp < Date.now()) return null
    return { sub: data.sub }
  } catch {
    return null
  }
}

export function setSessionCookie(event: H3Event, token: string): void {
  setCookie(event, COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  })
}

export function clearSessionCookie(event: H3Event): void {
  deleteCookie(event, COOKIE_NAME, { path: '/' })
}

export function getAdminSession(event: H3Event): { sub: string } | null {
  return verifySessionToken(getCookie(event, COOKIE_NAME))
}

export function requireAdmin(event: H3Event): { sub: string } {
  const session = getAdminSession(event)
  if (!session) {
    throw createError({ statusCode: 401, statusMessage: 'Giriş yapman gerekiyor.' })
  }
  return session
}
