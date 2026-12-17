import type { Post } from '#shared/types'

export default defineEventHandler(async (): Promise<Post[]> => {
  const data = await getSiteData()
  return [...data.posts].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})
