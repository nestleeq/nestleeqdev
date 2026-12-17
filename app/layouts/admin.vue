<script setup lang="ts">
const route = useRoute()
const { user, fetchMe, logout } = useAuth()

onMounted(() => {
  if (!user.value) fetchMe()
})

const links = [
  { label: 'Genel Bakış', to: '/admin', icon: 'dashboard' },
  { label: 'Projeler', to: '/admin/projects', icon: 'folder' },
  { label: 'Yazılar', to: '/admin/posts', icon: 'file' },
  { label: 'Mesajlar', to: '/admin/messages', icon: 'inbox' },
  { label: 'Ayarlar', to: '/admin/settings', icon: 'settings' },
]

function isActive(to: string) {
  return to === '/admin' ? route.path === '/admin' : route.path.startsWith(to)
}
</script>

<template>
  <div class="min-h-screen bg-ink-950 lg:grid lg:grid-cols-[260px_1fr]">
    <aside class="hidden border-r border-white/8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
      <div class="p-6">
        <BrandLogo />
        <p class="mt-2 pl-[46px] text-xs text-mist-500">Yönetim paneli</p>
      </div>

      <nav class="flex-1 space-y-1 px-3" aria-label="Yönetim menüsü">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors"
          :class="
            isActive(link.to)
              ? 'bg-white/6 text-mist-100'
              : 'text-mist-400 hover:bg-white/4 hover:text-mist-100'
          "
        >
          <AppIcon :name="link.icon" :size="16" />
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="border-t border-white/8 p-4">
        <div class="flex items-center gap-3 px-2 py-2">
          <div
            class="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-mint-400 to-sky-400 text-sm font-bold text-ink-950"
          >
            {{ (user?.username || 'A').slice(0, 1).toUpperCase() }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium">{{ user?.username || 'Yönetici' }}</p>
            <p class="text-xs text-mist-500">Yönetici</p>
          </div>
        </div>
        <div class="mt-2 flex gap-2">
          <NuxtLink to="/" class="btn btn-ghost btn-sm flex-1">
            <AppIcon name="external" :size="13" /> Site
          </NuxtLink>
          <button type="button" class="btn btn-ghost btn-sm" @click="logout">
            <AppIcon name="logout" :size="13" /> Çıkış
          </button>
        </div>
      </div>
    </aside>

    <div class="min-w-0">
      <header class="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-3 lg:hidden">
        <BrandLogo />
        <div class="flex items-center gap-2">
          <NuxtLink to="/" class="btn btn-ghost btn-sm" aria-label="Siteyi gör">
            <AppIcon name="external" :size="14" />
          </NuxtLink>
          <button type="button" class="btn btn-ghost btn-sm" aria-label="Çıkış yap" @click="logout">
            <AppIcon name="logout" :size="14" />
          </button>
        </div>
      </header>

      <nav class="flex gap-1 overflow-x-auto border-b border-white/8 px-3 py-2 lg:hidden" aria-label="Yönetim menüsü">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="shrink-0 rounded-full px-3 py-1.5 text-xs transition-colors"
          :class="isActive(link.to) ? 'bg-white/8 text-mist-100' : 'text-mist-400 hover:text-mist-100'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <main class="mx-auto w-full max-w-6xl p-4 sm:p-6 lg:p-10">
        <slot />
      </main>
    </div>
  </div>
</template>
