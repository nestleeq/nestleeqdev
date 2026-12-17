import type { Message } from '#shared/types'

export default defineEventHandler(async (): Promise<Message[]> => {
  const data = await getSiteData()
  return [...data.messages].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})
