<script setup lang="ts">
const { data: site } = await useSiteData()

const settings = computed(() => site.value?.settings)
const projects = computed(() => site.value?.projects ?? [])
const posts = computed(() => site.value?.posts ?? [])

const featuredProjects = computed(() => {
  const featured = projects.value.filter((project) => project.featured)
  return (featured.length ? featured : projects.value).slice(0, 3)
})

const latestPosts = computed(() => posts.value.slice(0, 3))
const skills = ['Nuxt', 'Vue', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Vercel']

useHead({ titleTemplate: '%s' })
useSeoMeta({
  title: () => `${settings.value?.brand ?? 'nestleeq'} · ${settings.value?.name ?? 'Kerem'}`,
  description: () => settings.value?.tagline ?? '',
})
</script>

<template>
  <div class="container-page pt-32 sm:pt-40">
    <section class="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
      <div class="animate-fade-up">
        <span class="chip chip-mint">
          <span class="relative flex h-1.5 w-1.5">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60" />
            <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint-400" />
          </span>
          {{ settings?.availability || 'Yeni projelere açık' }}
        </span>

        <h1
          class="mt-6 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl xl:text-7xl"
        >
          Merhaba, ben {{ settings?.name || 'Kerem' }}.
          <span class="gradient-text mt-2 block">Modern web deneyimleri üretiyorum.</span>
        </h1>

        <p class="mt-6 max-w-xl text-base leading-relaxed text-mist-400 sm:text-lg">
          {{ settings?.tagline }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <NuxtLink to="/projects" class="btn btn-primary">
            Projelerime göz at <AppIcon name="arrow-right" :size="16" />
          </NuxtLink>
          <NuxtLink to="/contact" class="btn btn-ghost">Benimle iletişime geç</NuxtLink>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist-500">
          <a v-if="settings?.github" :href="settings.github" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 transition-colors hover:text-mist-100">
            <AppIcon name="github" :size="14" /> GitHub
          </a>
          <a v-if="settings?.x" :href="settings.x" target="_blank" rel="noopener" class="transition-colors hover:text-mist-100">X</a>
          <a v-if="settings?.linkedin" :href="settings.linkedin" target="_blank" rel="noopener" class="transition-colors hover:text-mist-100">LinkedIn</a>
          <a v-if="settings?.email" :href="`mailto:${settings.email}`" class="inline-flex items-center gap-1.5 transition-colors hover:text-mist-100">
            <AppIcon name="mail" :size="14" /> {{ settings.email }}
          </a>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md lg:max-w-none">
        <div class="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-mint-400/20 via-sky-400/10 to-violet-400/20 blur-2xl" />

        <div class="card animate-float-slow overflow-hidden bg-ink-900/80 shadow-2xl backdrop-blur">
          <div class="flex items-center gap-2 border-b border-white/8 px-4 py-3">
            <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span class="ml-2 font-mono text-[11px] text-mist-500">nestleeq.config.ts</span>
            <span class="chip chip-mint ml-auto py-0 text-[10px]">● canlı</span>
          </div>

          <pre class="overflow-x-auto p-5 font-mono text-[12.5px] leading-7 sm:text-[13px]"><code><span class="text-mist-500">// bu site nasıl yapıldı?</span>
<span class="text-violet-400">export default</span> <span class="text-sky-400">defineSite</span>({
  <span class="text-mist-300">framework</span>: <span class="text-mint-300">'Nuxt 4'</span>,
  <span class="text-mist-300">styling</span>:   <span class="text-mint-300">'Tailwind CSS'</span>,
  <span class="text-mist-300">language</span>:  <span class="text-mint-300">'TypeScript'</span>,
  <span class="text-mist-300">deploy</span>:    <span class="text-mint-300">'Vercel'</span>,
  <span class="text-mist-300">vibe</span>:      <span class="text-mint-300">'pixel-perfect'</span>,
})</code></pre>

          <div class="flex items-center justify-between border-t border-white/8 px-5 py-3 font-mono text-[11px] text-mist-500">
            <span>main ✓ build 24s</span>
            <span class="text-mint-400">● Vercel</span>
          </div>
        </div>

        <span class="chip animate-float absolute -right-2 top-10 bg-ink-900/90 backdrop-blur sm:-right-5">Nuxt 4</span>
        <span class="chip animate-float absolute -left-2 bottom-24 bg-ink-900/90 backdrop-blur [animation-delay:1.2s] sm:-left-5">TypeScript</span>
        <span class="chip animate-float absolute -right-2 -bottom-4 bg-ink-900/90 backdrop-blur [animation-delay:2.1s] sm:-right-4">Vercel</span>
      </div>
    </section>

    <div class="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-white/8 py-4 text-sm text-mist-400 sm:mt-20">
      <span class="flex items-center gap-2">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60" />
          <span class="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
        </span>
        {{ settings?.availability }}
      </span>
      <span v-if="settings?.location" class="flex items-center gap-1.5">
        <AppIcon name="map-pin" :size="14" /> {{ settings.location }}
      </span>
      <span class="hidden items-center gap-1.5 sm:flex">
        <AppIcon name="sparkles" :size="14" /> Nuxt · Vue · TypeScript
      </span>
    </div>

    <section class="mt-24 sm:mt-32">
      <div class="flex items-end justify-between gap-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Seçili işler</p>
          <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Projeler</h2>
        </div>
        <NuxtLink to="/projects" class="group inline-flex items-center gap-1.5 text-sm text-mist-400 transition-colors hover:text-mint-300">
          Tümü <AppIcon name="arrow-right" :size="14" class="transition-transform group-hover:translate-x-0.5" />
        </NuxtLink>
      </div>

      <div class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" />
      </div>
      <p v-if="!featuredProjects.length" class="mt-8 text-sm text-mist-500">Henüz proje eklenmedi.</p>
    </section>

    <section class="mt-24 sm:mt-32">
      <div class="flex items-end justify-between gap-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Notlar</p>
          <h2 class="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Son yazılar</h2>
        </div>
        <NuxtLink to="/blog" class="group inline-flex items-center gap-1.5 text-sm text-mist-400 transition-colors hover:text-mint-300">
          Tümü <AppIcon name="arrow-right" :size="14" class="transition-transform group-hover:translate-x-0.5" />
        </NuxtLink>
      </div>

      <div class="mt-4">
        <PostCard v-for="post in latestPosts" :key="post.id" :post="post" />
      </div>
      <p v-if="!latestPosts.length" class="mt-8 text-sm text-mist-500">Henüz yazı yayınlanmadı.</p>
    </section>

    <section class="mt-24 grid gap-4 sm:mt-32 lg:grid-cols-[1fr_1.2fr]">
      <div class="card relative overflow-hidden p-8">
        <div class="grid-bg absolute inset-0 opacity-40" />
        <div class="relative">
          <div class="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-mint-400 to-sky-400 font-display text-3xl font-bold text-ink-950">
            {{ (settings?.name || 'K').slice(0, 1).toUpperCase() }}
          </div>
          <p class="mt-6 font-display text-2xl tracking-tight">Merhaba, ben {{ settings?.name }}.</p>
          <p class="mt-2 text-sm text-mist-400">{{ settings?.title }}</p>
        </div>
      </div>

      <div class="card p-8">
        <p class="text-base leading-relaxed text-mist-300">{{ settings?.bio }}</p>
        <div class="mt-6 flex flex-wrap gap-2">
          <span v-for="skill in skills" :key="skill" class="chip">{{ skill }}</span>
        </div>
        <NuxtLink to="/about" class="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-mint-300">
          Daha fazlası <AppIcon name="arrow-right" :size="14" class="transition-transform group-hover:translate-x-0.5" />
        </NuxtLink>
      </div>
    </section>

    <section class="mt-24 sm:mt-32">
      <div class="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-8 sm:p-12">
        <div class="grid-bg absolute inset-0 opacity-50" />
        <div class="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-mint-400/15 blur-[90px]" />
        <div class="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 class="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Birlikte bir şey <span class="gradient-text">inşa edelim.</span>
            </h2>
            <p class="mt-3 max-w-xl text-sm leading-relaxed text-mist-400">
              Bir fikir, bir proje ya da sadece merhaba... Gelen kutusu her zaman açık.
            </p>
          </div>
          <NuxtLink to="/contact" class="btn btn-primary shrink-0">
            İletişime geç <AppIcon name="arrow-up-right" :size="15" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
