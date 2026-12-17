import type { Message } from '#shared/types'

export default defineEventHandler(async (event): Promise<Message> => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  return updateSiteData((data) => {
    const message = data.messages.find((item) => item.id === id)
    if (!message) {
      throw createError({ statusCode: 404, statusMessage: 'Mesaj bulunamadı.' })
    }
    message.read = typeof body?.read === 'boolean' ? body.read : !message.read
    return message
  })
})
