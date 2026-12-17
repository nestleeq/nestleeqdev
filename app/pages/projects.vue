<script setup lang="ts">
const { data: site } = await useSiteData()

const activeTag = ref('Tümü')
const projects = computed(() => site.value?.projects ?? [])
const tags = computed(() => ['Tümü', ...new Set(projects.value.flatMap((project) => project.tags))])
const filtered = computed(() =>
  activeTag.value === 'Tümü'
    ? projects.value
    : projects.value.filter((project) => project.tags.includes(activeTag.value)),
)

useSeoMeta({
  title: 'Projeler',
  description: 'Üzerinde çalıştığım projeler, denemeler ve açık kaynak araçlar.',
})
</script>

<template>
  <div class="container-page pt-32 sm:pt-40">
    <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Portfolyo</p>
    <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
      Üzerinde çalıştığım şeyler.
    </h1>
    <p class="mt-4 max-w-2xl text-base leading-relaxed text-mist-400">
      Denemeler, açık kaynak araçlar ve gerçek ürünler. Bazıları yayında, bazıları hâlâ fırında.
    </p>

    <div class="mt-10 flex flex-wrap gap-2">
      <button
        v-for="tag in tags"
        :key="tag"
        type="button"
        class="chip transition-colors"
        :class="activeTag === tag ? 'chip-mint' : 'hover:border-white/25 hover:text-mist-100'"
        @click="activeTag = tag"
      >
        {{ tag }}
      </button>
    </div>

    <div class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ProjectCard v-for="project in filtered" :key="project.id" :project="project" />
    </div>

    <div v-if="!filtered.length" class="mt-16 rounded-2xl border border-dashed border-white/10 p-12 text-center">
      <p class="text-mist-400">Bu etikette henüz proje yok.</p>
      <button type="button" class="btn btn-ghost btn-sm mt-4" @click="activeTag = 'Tümü'">Tümünü göster</button>
    </div>

    <div class="mt-20 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-center">
      <p class="text-sm text-mist-400">Aklında bir fikir mi var? Birlikte hayata geçirelim.</p>
      <NuxtLink to="/contact" class="btn btn-primary btn-sm">İletişime geç</NuxtLink>
    </div>
  </div>
</template>
