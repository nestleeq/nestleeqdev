import type { Project } from '#shared/types'

export default defineEventHandler(async (event): Promise<Project> => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  return updateSiteData((data) => {
    const project = data.projects.find((item) => item.id === id)
    if (!project) {
      throw createError({ statusCode: 404, statusMessage: 'Proje bulunamadı.' })
    }

    project.title = asString(body?.title, 'Başlık', { required: true, max: 80 })
    project.description = asString(body?.description, 'Açıklama', { required: true, max: 600 })
    project.tags = asTags(body?.tags)
    project.url = asString(body?.url, 'Bağlantı', { max: 300 })
    project.repo = asString(body?.repo, 'Depo bağlantısı', { max: 300 })
    project.year = asYear(body?.year)
    project.featured = asBool(body?.featured)
    return project
  })
})
