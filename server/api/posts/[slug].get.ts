export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  const data = await getSiteData()
  const post = data.posts.find((item) => item.slug === slug && item.published)

  if (!post) {
    throw createError({ statusCode: 404, statusMessage: 'Yazı bulunamadı.' })
  }

  return { ...post, readingTime: readingTime(post.content) }
})
