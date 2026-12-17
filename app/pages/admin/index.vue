<script setup lang="ts">
import type { AdminOverview } from '#shared/types'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { data: overview } = await useFetch<AdminOverview>('/api/admin/overview', { server: false })
const { user } = useAuth()

const stats = computed(() => [
  { label: 'Proje', value: overview.value?.stats.projects ?? 0, hint: 'toplam', icon: 'folder', to: '/admin/projects' },
  {
    label: 'Yazı',
    value: overview.value?.stats.posts ?? 0,
    hint: `${overview.value?.stats.published ?? 0} yayında`,
    icon: 'file',
    to: '/admin/posts',
  },
  {
    label: 'Mesaj',
    value: overview.value?.stats.messages ?? 0,
    hint: `${overview.value?.stats.unread ?? 0} okunmamış`,
    icon: 'inbox',
    to: '/admin/messages',
  },
  { label: 'Yayında', value: overview.value?.stats.published ?? 0, hint: 'yazı', icon: 'eye', to: '/blog' },
])
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Yönetim</p>
        <h1 class="mt-2 font-display text-3xl font-semibold tracking-tight">Genel Bakış</h1>
        <p class="mt-2 text-sm text-mist-400">Tekrar hoş geldin, {{ user?.username || 'yönetici' }}.</p>
      </div>
      <div class="flex gap-2">
        <NuxtLink to="/admin/posts" class="btn btn-primary btn-sm">
          <AppIcon name="plus" :size="14" /> Yeni yazı
        </NuxtLink>
        <NuxtLink to="/" class="btn btn-ghost btn-sm">
          <AppIcon name="external" :size="14" /> Siteyi gör
        </NuxtLink>
      </div>
    </div>

    <div class="mt-6 space-y-3">
      <div
        v-if="overview?.storage === 'memory'"
        class="flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-sm text-amber-200"
      >
        <AppIcon name="alert" :size="17" class="mt-0.5 shrink-0" />
        <p>
          Kalıcı depolama yapılandırılmadı: Vercel'de yaptığın değişiklikler fonksiyon yeniden
          başladığında kaybolur. Upstash Redis bağlayıp
          <code class="font-mono text-xs">NUXT_UPSTASH_URL</code> ve
          <code class="font-mono text-xs">NUXT_UPSTASH_TOKEN</code> değerlerini ekle.
        </p>
      </div>

      <div
        v-if="overview?.passwordIsDefault"
        class="flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-sm text-amber-200"
      >
        <AppIcon name="alert" :size="17" class="mt-0.5 shrink-0" />
        <p>
          Varsayılan admin şifresi kullanılıyor. Yayına almadan önce
          <code class="font-mono text-xs">NUXT_ADMIN_PASSWORD</code> değerini değiştir.
        </p>
      </div>
    </div>

    <div class="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
      <NuxtLink
        v-for="stat in stats"
        :key="stat.label"
        :to="stat.to"
        class="card card-hover p-5"
      >
        <div class="flex items-center justify-between text-mist-500">
          <span class="text-xs font-medium uppercase tracking-wider">{{ stat.label }}</span>
          <AppIcon :name="stat.icon" :size="16" />
        </div>
        <p class="stat-value mt-3">{{ stat.value }}</p>
        <p class="mt-0.5 text-xs text-mist-500">{{ stat.hint }}</p>
      </NuxtLink>
    </div>

    <div class="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div class="card p-6">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg font-semibold">Son mesajlar</h2>
          <NuxtLink to="/admin/messages" class="text-xs text-mist-400 transition-colors hover:text-mint-300">Tümü →</NuxtLink>
        </div>

        <div v-if="overview?.recentMessages.length" class="mt-4 divide-y divide-white/8">
          <div v-for="message in overview.recentMessages" :key="message.id" class="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full" :class="message.read ? 'bg-white/15' : 'bg-mint-400'" />
            <div class="min-w-0 flex-1">
              <div class="flex items-baseline justify-between gap-3">
                <p class="truncate text-sm font-medium">{{ message.name }}</p>
                <span class="shrink-0 text-[11px] text-mist-500">{{ formatDateTime(message.createdAt) }}</span>
              </div>
              <p class="mt-0.5 truncate text-xs text-mist-400">{{ message.message }}</p>
            </div>
          </div>
        </div>
        <p v-else class="mt-4 text-sm text-mist-500">Henüz mesaj yok.</p>
      </div>

      <div class="card p-6">
        <h2 class="font-display text-lg font-semibold">Hızlı işlemler</h2>
        <div class="mt-4 space-y-2">
          <NuxtLink to="/admin/projects" class="flex items-center justify-between rounded-xl border border-white/8 px-4 py-3 text-sm text-mist-300 transition-colors hover:border-white/20 hover:text-mist-100">
            Proje ekle <AppIcon name="plus" :size="15" />
          </NuxtLink>
          <NuxtLink to="/admin/posts" class="flex items-center justify-between rounded-xl border border-white/8 px-4 py-3 text-sm text-mist-300 transition-colors hover:border-white/20 hover:text-mist-100">
            Yazı yaz <AppIcon name="pencil" :size="15" />
          </NuxtLink>
          <NuxtLink to="/admin/settings" class="flex items-center justify-between rounded-xl border border-white/8 px-4 py-3 text-sm text-mist-300 transition-colors hover:border-white/20 hover:text-mist-100">
            Site ayarları <AppIcon name="settings" :size="15" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
