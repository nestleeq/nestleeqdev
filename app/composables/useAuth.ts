interface AdminUser {
  username: string
}

export function useAuth() {
  const user = useState<AdminUser | null>('admin-user', () => null)
  const pending = useState<boolean>('admin-pending', () => false)

  async function fetchMe(): Promise<void> {
    pending.value = true
    try {
      const response = await $fetch<{ user: AdminUser | null }>('/api/auth/me')
      user.value = response.user
    } catch {
      user.value = null
    } finally {
      pending.value = false
    }
  }

  async function login(username: string, password: string): Promise<void> {
    const response = await $fetch<{ user: AdminUser }>('/api/auth/login', {
      method: 'POST',
      body: { username, password },
    })
    user.value = response.user
  }

  async function logout(): Promise<void> {
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
    } finally {
      user.value = null
      await navigateTo('/admin/login')
    }
  }

  return { user, pending, fetchMe, login, logout }
}
