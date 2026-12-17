import type { Post } from '#shared/types'

export default defineEventHandler(async (event): Promise<Post> => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  return updateSiteData((data) => {
    const post = data.posts.find((item) => item.id === id)
    if (!post) {
      throw createError({ statusCode: 404, statusMessage: 'Yazı bulunamadı.' })
    }

    post.title = asString(body?.title, 'Başlık', { required: true, max: 120 })
    post.content = asString(body?.content, 'İçerik', { required: true, max: 60_000 })
    post.excerpt = asString(body?.excerpt, 'Özet', { max: 300 }) || excerptFrom(post.content)
    post.tags = asTags(body?.tags)
    post.published = asBool(body?.published)

    const base = slugify(asString(body?.slug, 'Slug', { max: 80 }) || post.title)
    post.slug = uniqueSlug(
      base,
      data.posts.filter((item) => item.id !== post.id).map((item) => item.slug),
    )
    post.updatedAt = new Date().toISOString()
    return post
  })
})
