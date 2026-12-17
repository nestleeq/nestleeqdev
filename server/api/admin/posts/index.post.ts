import type { Post } from '#shared/types'

export default defineEventHandler(async (event): Promise<Post> => {
  const body = await readBody(event)

  return updateSiteData((data) => {
    const title = asString(body?.title, 'Başlık', { required: true, max: 120 })
    const content = asString(body?.content, 'İçerik', { required: true, max: 60_000 })
    const base = slugify(asString(body?.slug, 'Slug', { max: 80 }) || title)
    const now = new Date().toISOString()

    const post: Post = {
      id: newId('pst_'),
      slug: uniqueSlug(base, data.posts.map((item) => item.slug)),
      title,
      excerpt: asString(body?.excerpt, 'Özet', { max: 300 }) || excerptFrom(content),
      content,
      tags: asTags(body?.tags),
      published: asBool(body?.published),
      createdAt: now,
      updatedAt: now,
    }

    data.posts.unshift(post)
    return post
  })
})
