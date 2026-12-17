import { randomUUID } from 'node:crypto'

export default defineEventHandler(async (event) => {
  hitRateLimit(`contact:${getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'}`, 5)

  const body = await readBody<{ name?: unknown; email?: unknown; message?: unknown }>(event)

  const name = asString(body?.name, 'İsim', { required: true, min: 2, max: 80 })
  const email = asString(body?.email, 'E-posta', { required: true, max: 160 })
  const message = asString(body?.message, 'Mesaj', { required: true, min: 10, max: 5000 })

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Geçerli bir e-posta adresi gir.' })
  }

  await updateSiteData((data) => {
    data.messages.unshift({
      id: `msg_${randomUUID().replace(/-/g, '').slice(0, 12)}`,
      name,
      email,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    })
  })

  return { ok: true }
})
