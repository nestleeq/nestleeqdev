import type { Project } from '#shared/types'

export default defineEventHandler(async (): Promise<Project[]> => {
  const data = await getSiteData()
  return [...data.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})
