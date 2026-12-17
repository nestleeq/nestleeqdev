<script setup lang="ts">
const { data } = await useSiteData()
const settings = computed(() => data.value?.settings)
const year = new Date().getFullYear()

const socials = computed(() =>
  [
    { label: 'GitHub', href: settings.value?.github },
    { label: 'X', href: settings.value?.x },
    { label: 'LinkedIn', href: settings.value?.linkedin },
    { label: 'Instagram', href: settings.value?.instagram },
  ].filter((social) => Boolean(social.href)),
)
</script>

<template>
  <footer class="mt-24 border-t border-white/8">
    <div class="container-page py-14">
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandLogo />
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-mist-400">
            {{ settings?.tagline }}
          </p>
          <p v-if="settings?.location" class="mt-4 flex items-center gap-1.5 text-sm text-mist-500">
            <AppIcon name="map-pin" :size="14" /> {{ settings.location }}
          </p>
        </div>

        <div>
          <h3 class="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">Keşfet</h3>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><NuxtLink to="/projects" class="link-muted">Projeler</NuxtLink></li>
            <li><NuxtLink to="/blog" class="link-muted">Yazılar</NuxtLink></li>
            <li><NuxtLink to="/about" class="link-muted">Hakkımda</NuxtLink></li>
            <li><NuxtLink to="/contact" class="link-muted">İletişim</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-xs font-semibold uppercase tracking-[0.2em] text-mist-500">Bağlantılar</h3>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-if="settings?.email">
              <a :href="`mailto:${settings.email}`" class="link-muted">{{ settings.email }}</a>
            </li>
            <li v-for="social in socials" :key="social.label">
              <a :href="social.href" target="_blank" rel="noopener" class="link-muted">
                {{ social.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© {{ year }} nestleeq · Tüm hakları saklıdır.</p>
        <div class="flex items-center gap-5">
          <span>Nuxt 4 &amp; Vercel ile yapıldı</span>
          <NuxtLink to="/admin" class="link-muted">Admin</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
