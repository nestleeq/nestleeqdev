export default defineEventHandler(async (event) => {
  const data = await getSiteData()
  const config = useRuntimeConfig()

  const protocol = getRequestHeader(event, 'x-forwarded-proto') || 'http'
  const host =
    getRequestHeader(event, 'x-forwarded-host') ||
    getRequestHeader(event, 'host') ||
    'localhost:3000'
  const base = (config.public.siteUrl || `${protocol}://${host}`).replace(/\/+$/, '')

  const entries = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/projects', changefreq: 'monthly', priority: '0.8' },
    { loc: '/blog', changefreq: 'weekly', priority: '0.8' },
    { loc: '/about', changefreq: 'yearly', priority: '0.5' },
    { loc: '/contact', changefreq: 'yearly', priority: '0.4' },
    ...data.posts
      .filter((post) => post.published)
      .map((post) => ({
        loc: `/blog/${post.slug}`,
        lastmod: post.updatedAt.slice(0, 10),
        changefreq: 'yearly',
        priority: '0.6',
      })),
  ]

  const urls = entries
    .map(
      (entry) =>
        `  <url><loc>${base}${entry.loc}</loc>` +
        ('lastmod' in entry && entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : '') +
        `<changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`,
    )
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
