<script setup lang="ts">
const { data: site } = await useSiteData()
const posts = computed(() => site.value?.posts ?? [])

useSeoMeta({
  title: 'Yazılar',
  description: 'Frontend, Nuxt, açık kaynak ve ara sıra kişisel notlar.',
})
</script>

<template>
  <div class="container-page pt-32 sm:pt-40">
    <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Defter</p>
    <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
      Yazdıklarım.
    </h1>
    <p class="mt-4 max-w-2xl text-base leading-relaxed text-mist-400">
      Frontend, Nuxt, açık kaynak ve ara sıra kişisel notlar. Uzun yazı yerine işe yarayan notlar.
    </p>

    <div class="mt-10">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>

    <div v-if="!posts.length" class="mt-16 rounded-2xl border border-dashed border-white/10 p-12 text-center">
      <p class="text-mist-400">Henüz yayınlanmış yazı yok.</p>
      <NuxtLink to="/" class="btn btn-ghost btn-sm mt-4">Ana sayfaya dön</NuxtLink>
    </div>
  </div>
</template>
