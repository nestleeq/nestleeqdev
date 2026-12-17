<script setup lang="ts">
const { data: site } = await useSiteData()
const settings = computed(() => site.value?.settings)

const focuses = [
  { title: 'Arayüz geliştirme', text: 'Vue ve Nuxt ile hızlı, erişilebilir ve bakımı kolay arayüzler.' },
  { title: 'Tasarım merakı', text: 'Tipografi, boşluk ve mikro etkileşimlerle ince ayar yapmak.' },
  { title: 'Açık kaynak', text: 'Küçük araçlar yayınlamak ve başka projelere katkı vermek.' },
]

const skills = ['Nuxt', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Nitro', 'Vercel', 'Git']

useSeoMeta({
  title: 'Hakkımda',
  description: 'Kerem (nestleeq) kimdir? Frontend geliştirme, tasarım ve açık kaynak üzerine.',
})
</script>

<template>
  <div class="container-page pt-32 sm:pt-40">
    <div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Hakkımda</p>
        <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Merhaba, ben <span class="gradient-text">{{ settings?.name || 'Kerem' }}</span>.
        </h1>
        <p class="mt-3 text-sm text-mist-500">{{ settings?.title }}</p>

        <div class="card mt-8 space-y-4 p-6 text-sm">
          <div v-if="settings?.location" class="flex items-center gap-2.5 text-mist-300">
            <AppIcon name="map-pin" :size="15" class="text-mint-400" /> {{ settings.location }}
          </div>
          <div v-if="settings?.email" class="flex items-center gap-2.5 text-mist-300">
            <AppIcon name="mail" :size="15" class="text-mint-400" />
            <a :href="`mailto:${settings.email}`" class="transition-colors hover:text-mint-300">{{ settings.email }}</a>
          </div>
          <div class="flex items-center gap-2.5 text-mist-300">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
            </span>
            {{ settings?.availability }}
          </div>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          <a v-if="settings?.github" :href="settings.github" target="_blank" rel="noopener" class="chip hover:border-white/25 hover:text-mist-100">GitHub</a>
          <a v-if="settings?.x" :href="settings.x" target="_blank" rel="noopener" class="chip hover:border-white/25 hover:text-mist-100">X</a>
          <a v-if="settings?.linkedin" :href="settings.linkedin" target="_blank" rel="noopener" class="chip hover:border-white/25 hover:text-mist-100">LinkedIn</a>
          <a v-if="settings?.instagram" :href="settings.instagram" target="_blank" rel="noopener" class="chip hover:border-white/25 hover:text-mist-100">Instagram</a>
        </div>
      </div>

      <div>
        <p class="text-lg leading-relaxed text-mist-300">{{ settings?.bio }}</p>

        <div class="mt-10 grid gap-3 sm:grid-cols-3">
          <div v-for="focus in focuses" :key="focus.title" class="card card-hover p-5">
            <h2 class="font-display text-base font-semibold">{{ focus.title }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-mist-400">{{ focus.text }}</p>
          </div>
        </div>

        <h2 class="mt-12 font-display text-xl font-semibold tracking-tight">Kullandığım araçlar</h2>
        <div class="mt-4 flex flex-wrap gap-2">
          <span v-for="skill in skills" :key="skill" class="chip">{{ skill }}</span>
        </div>

        <div class="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h2 class="font-display text-lg font-semibold">Şu an</h2>
          <p class="mt-2 text-sm leading-relaxed text-mist-400">
            Yeni projelere ve ilginç fikirlere açığım. Bu sitedeki her şey Nuxt 4 ile yazıldı
            ve Vercel'de yayınlanıyor.
          </p>
          <NuxtLink to="/contact" class="btn btn-primary btn-sm mt-5">Bir şey yaz</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
