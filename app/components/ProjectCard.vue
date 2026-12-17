<script setup lang="ts">
import type { Project } from '#shared/types'

const props = defineProps<{ project: Project }>()
const link = computed(() => props.project.url || props.project.repo)
</script>

<template>
  <article class="card card-hover group relative flex h-full flex-col p-6">
    <div class="flex items-start justify-between gap-4">
      <div
        class="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/4 font-display text-lg font-semibold text-mint-300"
      >
        {{ project.title.slice(0, 1).toUpperCase() }}
      </div>
      <span v-if="project.year" class="font-mono text-xs text-mist-500">{{ project.year }}</span>
    </div>

    <h3 class="mt-5 font-display text-lg font-semibold tracking-tight">
      <NuxtLink
        v-if="link"
        :to="link"
        target="_blank"
        rel="noopener"
        class="after:absolute after:inset-0"
      >
        {{ project.title }}
      </NuxtLink>
      <span v-else>{{ project.title }}</span>
    </h3>

    <p class="mt-2.5 flex-1 text-sm leading-relaxed text-mist-400">{{ project.description }}</p>

    <div v-if="project.tags.length" class="mt-5 flex flex-wrap gap-1.5">
      <span v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</span>
    </div>

    <div class="mt-5 flex items-center gap-4 text-xs text-mist-500">
      <span v-if="project.repo" class="inline-flex items-center gap-1.5">
        <AppIcon name="github" :size="13" /> GitHub
      </span>
      <span v-if="project.url" class="inline-flex items-center gap-1.5">
        <AppIcon name="external" :size="13" /> Canlı site
      </span>
    </div>
  </article>
</template>
