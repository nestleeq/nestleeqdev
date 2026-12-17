import type { AdminOverview } from '#shared/types'

export default defineEventHandler(async (): Promise<AdminOverview> => {
  const config = useRuntimeConfig()
  const data = await getSiteData()

  return {
    storage: storageKind(),
    passwordIsDefault: !config.adminPassword || config.adminPassword === 'nestleeq',
    stats: {
      projects: data.projects.length,
      posts: data.posts.length,
      published: data.posts.filter((post) => post.published).length,
      messages: data.messages.length,
      unread: data.messages.filter((message) => !message.read).length,
    },
    recentMessages: data.messages.slice(0, 5),
  }
})
