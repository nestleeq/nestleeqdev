import type { Project } from '#shared/types'

export default defineEventHandler(async (event): Promise<Project> => {
  const body = await readBody(event)

  return updateSiteData((data) => {
    const project: Project = {
      id: newId('prj_'),
      title: asString(body?.title, 'Başlık', { required: true, max: 80 }),
      description: asString(body?.description, 'Açıklama', { required: true, max: 600 }),
      tags: asTags(body?.tags),
      url: asString(body?.url, 'Bağlantı', { max: 300 }),
      repo: asString(body?.repo, 'Depo bağlantısı', { max: 300 }),
      year: asYear(body?.year),
      featured: asBool(body?.featured),
      createdAt: new Date().toISOString(),
    }
    data.projects.unshift(project)
    return project
  })
})
