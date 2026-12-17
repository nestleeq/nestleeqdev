export default defineEventHandler((event) => {
  if (event.path.startsWith('/api/admin/')) {
    requireAdmin(event)
  }
})
