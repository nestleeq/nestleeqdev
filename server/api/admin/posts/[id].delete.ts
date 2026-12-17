export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  await updateSiteData((data) => {
    const index = data.posts.findIndex((item) => item.id === id)
    if (index === -1) {
      throw createError({ statusCode: 404, statusMessage: 'Yazı bulunamadı.' })
    }
    data.posts.splice(index, 1)
  })

  return { ok: true }
})
