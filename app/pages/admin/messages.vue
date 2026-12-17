<script setup lang="ts">
import type { Message } from '#shared/types'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { data: messages, refresh } = await useFetch<Message[]>('/api/admin/messages', { server: false })

const filter = ref<'all' | 'unread'>('all')
const error = ref('')

const unread = computed(() => (messages.value ?? []).filter((message) => !message.read).length)
const filtered = computed(() =>
  (messages.value ?? []).filter((message) => filter.value === 'all' || !message.read),
)

async function toggleRead(message: Message) {
  error.value = ''
  try {
    await $fetch(`/api/admin/messages/${message.id}`, { method: 'PATCH', body: { read: !message.read } })
    await refresh()
  } catch (err) {
    error.value = errorMessage(err)
  }
}

async function remove(message: Message) {
  if (!window.confirm(`${message.name} adlı kişinin mesajı silinsin mi?`)) return
  error.value = ''
  try {
    await $fetch(`/api/admin/messages/${message.id}`, { method: 'DELETE' })
    await refresh()
  } catch (err) {
    error.value = errorMessage(err)
  }
}

function replyHref(message: Message) {
  return `mailto:${message.email}?subject=${encodeURIComponent('Mesajın hakkında')}`
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Gelen kutusu</p>
        <h1 class="mt-2 font-display text-3xl font-semibold tracking-tight">Mesajlar</h1>
        <p class="mt-2 text-sm text-mist-400">İletişim formundan gelen mesajlar.</p>
      </div>

      <div class="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1 text-xs">
        <button
          type="button"
          class="rounded-full px-3.5 py-1.5 transition-colors"
          :class="filter === 'all' ? 'bg-white/8 text-mist-100' : 'text-mist-400 hover:text-mist-100'"
          @click="filter = 'all'"
        >
          Tümü
        </button>
        <button
          type="button"
          class="rounded-full px-3.5 py-1.5 transition-colors"
          :class="filter === 'unread' ? 'bg-white/8 text-mist-100' : 'text-mist-400 hover:text-mist-100'"
          @click="filter = 'unread'"
        >
          Okunmamış ({{ unread }})
        </button>
      </div>
    </div>

    <p v-if="error" class="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">{{ error }}</p>

    <div class="mt-5 space-y-3">
      <article
        v-for="message in filtered"
        :key="message.id"
        class="card p-5"
        :class="message.read ? '' : 'border-mint-400/25'"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-mint-400/80 to-sky-400/80 font-display text-sm font-bold text-ink-950">
              {{ message.name.slice(0, 1).toUpperCase() }}
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <p class="font-medium">{{ message.name }}</p>
                <span v-if="!message.read" class="chip chip-mint py-0 text-[10px]">Yeni</span>
              </div>
              <a :href="`mailto:${message.email}`" class="text-xs text-mist-400 transition-colors hover:text-mint-300">{{ message.email }}</a>
            </div>
          </div>
          <time class="text-[11px] text-mist-500">{{ formatDateTime(message.createdAt) }}</time>
        </div>

        <p class="mt-4 whitespace-pre-line text-sm leading-relaxed text-mist-300">{{ message.message }}</p>

        <div class="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
          <a :href="replyHref(message)" class="btn btn-primary btn-sm">
            <AppIcon name="send" :size="13" /> Yanıtla
          </a>
          <button type="button" class="btn btn-ghost btn-sm" @click="toggleRead(message)">
            <AppIcon :name="message.read ? 'eye-off' : 'check'" :size="13" />
            {{ message.read ? 'Okunmadı yap' : 'Okundu yap' }}
          </button>
          <button type="button" class="btn btn-danger btn-sm ml-auto" aria-label="Mesajı sil" @click="remove(message)">
            <AppIcon name="trash" :size="13" />
          </button>
        </div>
      </article>
    </div>

    <div v-if="!filtered.length" class="card mt-5 px-5 py-16 text-center">
      <div class="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/4 text-mist-500">
        <AppIcon name="inbox" :size="22" />
      </div>
      <p class="mt-4 text-sm text-mist-400">
        {{ filter === 'unread' ? 'Okunmamış mesaj yok.' : 'Henüz mesaj yok.' }}
      </p>
      <p class="mt-1 text-xs text-mist-500">İletişim formundan gelen mesajlar burada görünecek.</p>
    </div>
  </div>
</template>
