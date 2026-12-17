<script setup lang="ts">
const route = useRoute()
const scrolled = ref(false)
const open = ref(false)

const links = [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Projeler', to: '/projects' },
  { label: 'Yazılar', to: '/blog' },
  { label: 'Hakkımda', to: '/about' },
]

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(() => route.fullPath, () => {
  open.value = false
})

function isActive(to: string) {
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
    <div class="container-page">
      <div
        class="flex items-center justify-between rounded-2xl border px-3 py-2.5 transition-all duration-300 sm:rounded-full sm:px-4"
        :class="
          scrolled || open
            ? 'border-white/10 bg-ink-950/80 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        "
      >
        <BrandLogo />

        <nav class="hidden items-center gap-1 md:flex" aria-label="Ana menü">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="rounded-full px-3.5 py-2 text-sm transition-colors"
            :class="isActive(link.to) ? 'bg-white/8 text-mist-100' : 'text-mist-400 hover:text-mist-100'"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <NuxtLink to="/contact" class="btn btn-primary btn-sm hidden sm:inline-flex">
            İletişim <AppIcon name="arrow-up-right" :size="14" />
          </NuxtLink>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-mist-200 transition hover:border-white/25 md:hidden"
            :aria-expanded="open"
            aria-label="Menüyü aç veya kapat"
            @click="open = !open"
          >
            <AppIcon :name="open ? 'close' : 'menu'" :size="18" />
          </button>
        </div>
      </div>

      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="open"
          class="mt-2 rounded-2xl border border-white/10 bg-ink-900/95 p-3 backdrop-blur-xl md:hidden"
        >
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="block rounded-xl px-3 py-2.5 text-sm transition-colors"
            :class="isActive(link.to) ? 'bg-white/6 text-mist-100' : 'text-mist-400 hover:bg-white/4 hover:text-mist-100'"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink to="/contact" class="btn btn-primary mt-2 w-full">İletişim</NuxtLink>
        </div>
      </Transition>
    </div>
  </header>
</template>
