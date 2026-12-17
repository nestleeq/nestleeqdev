export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const isProduction = process.env.NODE_ENV === 'production'

  if (isProduction && (!config.adminPassword || config.adminPassword === 'nestleeq')) {
    throw createError({
      statusCode: 503,
      statusMessage:
        'Admin girişi henüz yapılandırılmamış. NUXT_ADMIN_PASSWORD ortam değişkenini ayarla.',
    })
  }

  hitRateLimit(`login:${getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'}`)

  const body = await readBody<{ username?: unknown; password?: unknown }>(event)
  const username = typeof body?.username === 'string' ? body.username.trim() : ''
  const password = typeof body?.password === 'string' ? body.password : ''

  // Sabit gecikme + sabit zamanlı karşılaştırma: kaba kuvvet ve zamanlama denemelerini zorlaştırır.
  await new Promise((resolve) => setTimeout(resolve, 300))

  const validUser = safeEqual(username, config.adminUsername)
  const validPass = safeEqual(password, config.adminPassword)

  if (!validUser || !validPass) {
    throw createError({ statusCode: 401, statusMessage: 'Kullanıcı adı veya şifre hatalı.' })
  }

  setSessionCookie(event, createSessionToken(config.adminUsername))
  return { ok: true, user: { username: config.adminUsername } }
})
