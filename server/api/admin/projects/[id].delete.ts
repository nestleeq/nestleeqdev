export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  await updateSiteData((data) => {
    const index = data.projects.findIndex((item) => item.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, statusMessage: 'Proje bulunamadı.' })
    }
    data.projects.splice(index, 1)
  })

  return { ok: true }
})
