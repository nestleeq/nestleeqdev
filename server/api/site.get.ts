import type { PublicSite } from '#shared/types'

export default defineEventHandler(async (): Promise<PublicSite> => {
  const data = await getSiteData()

  return {
    settings: data.settings,
    projects: [...data.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    posts: data.posts
      .filter((post) => post.published)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map(({ content, ...post }) => ({ ...post, readingTime: readingTime(content) })),
  }
})
