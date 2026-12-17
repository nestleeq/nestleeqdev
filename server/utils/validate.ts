interface Limits {
  required?: boolean
  min?: number
  max?: number
}

export function asString(value: unknown, field: string, limits: Limits = {}): string {
  const text = typeof value === 'string' ? value.trim() : ''
  if (limits.required && !text) {
    throw createError({ statusCode: 400, statusMessage: `${field} zorunlu.` })
  }
  if (text && limits.min && text.length < limits.min) {
    throw createError({
      statusCode: 400,
      statusMessage: `${field} en az ${limits.min} karakter olmalı.`,
    })
  }
  if (text && limits.max && text.length > limits.max) {
    throw createError({
      statusCode: 400,
      statusMessage: `${field} en fazla ${limits.max} karakter olabilir.`,
    })
  }
  return text
}

export function asTags(value: unknown, max = 8): string[] {
  const raw = Array.isArray(value)
    ? value.map((item) => String(item))
    : typeof value === 'string'
      ? value.split(',')
      : []
  return [...new Set(raw.map((item) => item.trim()).filter(Boolean))].slice(0, max)
}

export function asBool(value: unknown): boolean {
  return value === true || value === 'true' || value === 1 || value === '1'
}

export function asYear(value: unknown): string {
  const year = typeof value === 'number' ? String(value) : asString(value, 'Yıl', { max: 4 })
  return /^\d{4}$/.test(year) ? year : ''
}

export function slugify(input: string): string {
  const map: Record<string, string> = {
    ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u',
    Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u',
  }
  return input
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, (char) => map[char] ?? char)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

export function uniqueSlug(base: string, taken: string[]): string {
  const slug = base || 'yazi'
  if (!taken.includes(slug)) return slug
  let index = 2
  while (taken.includes(`${slug}-${index}`)) index++
  return `${slug}-${index}`
}
