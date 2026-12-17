export default defineNuxtRouteMiddleware(async () => {
  // Yönetim paneli istemci tarafında doğrulanır; asıl koruma sunucudaki /api/admin guard'ında.
  if (import.meta.server) return

  const { user, fetchMe } = useAuth()
  if (user.value) return

  await fetchMe()
  if (!user.value) {
    return navigateTo('/admin/login')
  }
})
