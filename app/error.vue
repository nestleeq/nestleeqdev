<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const statusCode = computed(() => props.error?.statusCode ?? 500)
const title = computed(() => (statusCode.value === 404 ? 'Sayfa bulunamadı' : 'Bir şeyler ters gitti'))

useSeoMeta({ title: title.value })
</script>

<template>
  <div class="relative min-h-screen overflow-hidden">
    <div class="grid-bg absolute inset-0 opacity-60" />
    <div class="container-page relative flex min-h-screen flex-col items-center justify-center py-20 text-center">
      <p class="font-display text-8xl font-bold tracking-tighter sm:text-9xl">
        <span class="gradient-text">{{ statusCode }}</span>
      </p>
      <h1 class="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{{ title }}</h1>
      <p class="mt-3 max-w-md text-sm leading-relaxed text-mist-400">
        {{ error?.statusMessage || 'Aradığın sayfa burada değil. Belki taşınmış ya da hiç var olmamıştır.' }}
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <NuxtLink to="/" class="btn btn-primary">Ana sayfaya dön</NuxtLink>
        <NuxtLink to="/blog" class="btn btn-ghost">Yazılara bak</NuxtLink>
      </div>
    </div>
  </div>
</template>
