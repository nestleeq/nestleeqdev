export default defineEventHandler((event) => {
  const session = getAdminSession(event)
  return { user: session ? { username: session.sub } : null }
})
