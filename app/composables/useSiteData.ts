import type { PublicSite } from '#shared/types'

export function useSiteData() {
  return useAsyncData<PublicSite>('site-data', () => $fetch('/api/site'))
}
