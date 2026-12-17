export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  await updateSiteData((data) => {
    const index = data.messages.findIndex((item) => item.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, statusMessage: 'Mesaj bulunamadı.' })
    }
    data.messages.splice(index, 1)
  })

  return { ok: true }
})
