import type { SiteSettings } from '#shared/types'

export default defineEventHandler(async (): Promise<SiteSettings> => {
  const data = await getSiteData()
  return data.settings
})
