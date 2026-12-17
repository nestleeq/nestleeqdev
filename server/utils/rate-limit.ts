const buckets = new Map<string, { count: number; resetAt: number }>()

export function hitRateLimit(key: string, limit = 8, windowMs = 10 * 60 * 1000): void {
  const now = Date.now()
  const bucket = buckets.get(key)

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return
  }

  bucket.count += 1
  if (bucket.count > limit) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.',
    })
  }
}
