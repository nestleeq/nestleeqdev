<script setup lang="ts">
import type { PublicPost } from '#shared/types'

defineProps<{ post: PublicPost }>()
</script>

<template>
  <NuxtLink
    :to="`/blog/${post.slug}`"
    class="group flex flex-col gap-3 border-b border-white/8 py-7 transition-colors hover:border-white/15 sm:flex-row sm:gap-8"
  >
    <time class="shrink-0 font-mono text-xs uppercase tracking-wider text-mist-500 sm:w-36 sm:pt-1">
      {{ formatDate(post.createdAt) }}
    </time>

    <div class="min-w-0 flex-1">
      <h3 class="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-mint-300">
        {{ post.title }}
      </h3>
      <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-mist-400">{{ post.excerpt }}</p>
      <div class="mt-3 flex flex-wrap items-center gap-2 text-xs text-mist-500">
        <span class="inline-flex items-center gap-1"><AppIcon name="clock" :size="12" /> {{ post.readingTime }} dk okuma</span>
        <span v-for="tag in post.tags" :key="tag" class="chip py-0.5">{{ tag }}</span>
      </div>
    </div>

    <span class="hidden text-mist-500 transition-all group-hover:translate-x-1 group-hover:text-mint-300 sm:block">
      <AppIcon name="arrow-right" :size="18" />
    </span>
  </NuxtLink>
</template>
