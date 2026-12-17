import type { SiteSettings } from '#shared/types'

const limits: Record<keyof SiteSettings, number> = {
  name: 60,
  brand: 40,
  title: 120,
  tagline: 240,
  bio: 2000,
  email: 160,
  location: 120,
  github: 300,
  x: 300,
  linkedin: 300,
  instagram: 300,
  availability: 80,
}

export default defineEventHandler(async (event): Promise<SiteSettings> => {
  const body = await readBody<Record<string, unknown>>(event)

  return updateSiteData((data) => {
    const next = { ...data.settings }

    for (const key of Object.keys(limits) as (keyof SiteSettings)[]) {
      if (!(key in body)) continue
      let value = asString(body[key], key, { max: limits[key] })
      if (['github', 'x', 'linkedin', 'instagram'].includes(key) && value && !/^https?:\/\//i.test(value)) {
        value = `https://${value}`
      }
      next[key] = value
    }

    next.name = asString(next.name, 'İsim', { required: true, max: limits.name })
    next.brand = asString(next.brand, 'Marka', { required: true, max: limits.brand })
    next.title = asString(next.title, 'Başlık', { required: true, max: limits.title })

    if (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) {
      throw createError({ statusCode: 400, statusMessage: 'Geçerli bir e-posta adresi gir.' })
    }

    data.settings = next
    return next
  })
})
