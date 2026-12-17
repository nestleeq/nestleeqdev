<script setup lang="ts">
import { marked } from 'marked'

interface DetailPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  tags: string[]
  published: boolean
  createdAt: string
  updatedAt: string
  readingTime: number
}

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const { data: post } = await useFetch<DetailPost>(() => `/api/posts/${encodeURIComponent(slug.value)}`)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Yazı bulunamadı', fatal: true })
}

const html = computed(() => marked.parse(post.value?.content ?? '', { async: false }) as string)

useSeoMeta({
  title: () => post.value?.title ?? 'Yazı',
  description: () => post.value?.excerpt ?? '',
  ogType: 'article',
})
</script>

<template>
  <article v-if="post" class="container-page pt-32 sm:pt-40">
    <NuxtLink to="/blog" class="group inline-flex items-center gap-1.5 text-sm text-mist-400 transition-colors hover:text-mint-300">
      <AppIcon name="chevron-left" :size="14" class="transition-transform group-hover:-translate-x-0.5" />
      Tüm yazılar
    </NuxtLink>

    <header class="mt-8 max-w-3xl">
      <div class="flex flex-wrap items-center gap-2">
        <span v-for="tag in post.tags" :key="tag" class="chip chip-mint">{{ tag }}</span>
      </div>
      <h1 class="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
        {{ post.title }}
      </h1>
      <p class="mt-4 text-base leading-relaxed text-mist-400 sm:text-lg">{{ post.excerpt }}</p>
      <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/8 pb-8 text-xs text-mist-500">
        <time>{{ formatDate(post.createdAt) }}</time>
        <span class="inline-flex items-center gap-1"><AppIcon name="clock" :size="12" /> {{ post.readingTime }} dk okuma</span>
        <span>Yazar: nestleeq</span>
      </div>
    </header>

    <div class="prose-nest mt-10 max-w-3xl" v-html="html" />

    <footer class="mt-14 max-w-3xl border-t border-white/8 pt-8">
      <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p class="text-sm text-mist-400">Bu yazı işine yaradı mı? Bir şey sormak istersen yazabilirsin.</p>
        <NuxtLink to="/contact" class="btn btn-ghost btn-sm">İletişime geç</NuxtLink>
      </div>
    </footer>
  </article>
</template>
