<script setup lang="ts">
import { marked } from 'marked'
import type { Post } from '#shared/types'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { data: posts, refresh } = await useFetch<Post[]>('/api/admin/posts', { server: false })

const editing = ref<Post | null>(null)
const showForm = ref(false)
const preview = ref(false)
const saving = ref(false)
const error = ref('')
const notice = ref('')

const form = reactive({
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  tags: '',
  published: false,
})

const previewHtml = computed(() =>
  marked.parse(form.content || '*Önizleme için biraz içerik yaz...*', { async: false }) as string,
)

function closeForm() {
  showForm.value = false
  editing.value = null
  preview.value = false
  error.value = ''
}

function startCreate() {
  editing.value = null
  Object.assign(form, { title: '', slug: '', excerpt: '', content: '', tags: '', published: false })
  error.value = ''
  preview.value = false
  showForm.value = true
}

function startEdit(post: Post) {
  editing.value = post
  Object.assign(form, {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    tags: post.tags.join(', '),
    published: post.published,
  })
  error.value = ''
  preview.value = false
  showForm.value = true
}

function flash(text: string) {
  notice.value = text
  window.setTimeout(() => {
    if (notice.value === text) notice.value = ''
  }, 3500)
}

async function save() {
  if (saving.value) return
  saving.value = true
  error.value = ''
  try {
    const body = { ...form }
    if (editing.value) {
      await $fetch(`/api/admin/posts/${editing.value.id}`, { method: 'PUT', body })
    } else {
      await $fetch('/api/admin/posts', { method: 'POST', body })
    }
    await refresh()
    flash(editing.value ? 'Yazı güncellendi.' : 'Yazı oluşturuldu.')
    closeForm()
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    saving.value = false
  }
}

async function remove(post: Post) {
  if (!window.confirm(`"${post.title}" silinsin mi? Bu işlem geri alınamaz.`)) return
  try {
    await $fetch(`/api/admin/posts/${post.id}`, { method: 'DELETE' })
    await refresh()
    flash('Yazı silindi.')
  } catch (err) {
    error.value = errorMessage(err)
  }
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">İçerik</p>
        <h1 class="mt-2 font-display text-3xl font-semibold tracking-tight">Yazılar</h1>
        <p class="mt-2 text-sm text-mist-400">Blog yazılarını yaz, düzenle ve yayınla. Markdown desteklenir.</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" @click="showForm ? closeForm() : startCreate()">
        <AppIcon :name="showForm ? 'close' : 'plus'" :size="14" />
        {{ showForm ? 'Kapat' : 'Yeni yazı' }}
      </button>
    </div>

    <div class="mt-5 space-y-3">
      <p v-if="notice" class="rounded-xl border border-mint-400/25 bg-mint-400/10 px-4 py-2.5 text-sm text-mint-300">{{ notice }}</p>
      <p v-if="error && !showForm" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">{{ error }}</p>
    </div>

    <form v-if="showForm" class="card mt-5 space-y-5 p-6" @submit.prevent="save">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-display text-lg font-semibold">{{ editing ? 'Yazıyı düzenle' : 'Yeni yazı' }}</h2>
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-ghost btn-sm" @click="preview = !preview">
            <AppIcon :name="preview ? 'pencil' : 'eye'" :size="13" />
            {{ preview ? 'Editör' : 'Önizleme' }}
          </button>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <label for="post-title" class="label">Başlık</label>
          <input id="post-title" v-model="form.title" required maxlength="120" class="field" placeholder="Yazının başlığı" />
        </div>
        <div>
          <label for="post-slug" class="label">Slug</label>
          <input id="post-slug" v-model="form.slug" maxlength="80" class="field font-mono text-xs" placeholder="otomatik-olussun" />
        </div>
      </div>

      <div>
        <label for="post-excerpt" class="label">Özet</label>
        <textarea id="post-excerpt" v-model="form.excerpt" maxlength="300" rows="2" class="field resize-y" placeholder="Boş bırakırsan içerikten otomatik üretilir." />
      </div>

      <div class="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <label for="post-tags" class="label">Etiketler</label>
          <input id="post-tags" v-model="form.tags" class="field" placeholder="Nuxt, Vue, Notlar" />
        </div>
        <label class="flex cursor-pointer items-end gap-2.5 pb-3 text-sm text-mist-300">
          <input v-model="form.published" type="checkbox" class="mb-0.5 h-4 w-4 accent-mint-400" />
          Yayında
        </label>
      </div>

      <div>
        <div class="flex items-center justify-between">
          <label for="post-content" class="label">İçerik <span class="ml-1 normal-case tracking-normal text-mist-500">(Markdown)</span></label>
          <span class="mb-1.5 font-mono text-[11px] text-mist-500">{{ form.content.length }} karakter</span>
        </div>

        <div v-if="preview" class="prose-nest min-h-[22rem] rounded-xl border border-white/10 bg-white/[0.02] p-5" v-html="previewHtml" />
        <textarea
          v-else
          id="post-content"
          v-model="form.content"
          required
          rows="16"
          class="field resize-y font-mono text-[13px] leading-relaxed"
          placeholder="## Merhaba&#10;&#10;Markdown ile yaz..."
        />
      </div>

      <p v-if="error" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">{{ error }}</p>

      <div class="flex items-center gap-2 border-t border-white/8 pt-5">
        <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
          <AppIcon name="save" :size="14" /> {{ saving ? 'Kaydediliyor...' : editing ? 'Güncelle' : 'Oluştur' }}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" @click="closeForm">Vazgeç</button>
        <NuxtLink
          v-if="editing?.published"
          :to="`/blog/${editing.slug}`"
          target="_blank"
          class="btn btn-ghost btn-sm ml-auto"
        >
          <AppIcon name="external" :size="13" /> Görüntüle
        </NuxtLink>
      </div>
    </form>

    <div class="card mt-5 overflow-hidden">
      <div class="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
        <h2 class="text-sm font-medium text-mist-300">Tüm yazılar</h2>
        <span class="chip py-0.5">{{ posts?.length ?? 0 }}</span>
      </div>

      <div v-if="posts?.length">
        <div
          v-for="post in posts"
          :key="post.id"
          class="flex flex-col gap-3 border-b border-white/8 px-5 py-4 last:border-0 sm:flex-row sm:items-center"
        >
          <span class="h-2 w-2 shrink-0 rounded-full" :class="post.published ? 'bg-mint-400' : 'bg-white/15'" />
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <p class="font-medium">{{ post.title }}</p>
              <span v-if="!post.published" class="chip py-0 text-[10px]">Taslak</span>
            </div>
            <p class="mt-1 truncate font-mono text-[11px] text-mist-500">
              /blog/{{ post.slug }} · {{ formatDate(post.updatedAt) }}
            </p>
          </div>
          <div class="flex shrink-0 gap-2">
            <NuxtLink
              v-if="post.published"
              :to="`/blog/${post.slug}`"
              target="_blank"
              class="btn btn-ghost btn-sm"
              aria-label="Yazıyı görüntüle"
            >
              <AppIcon name="external" :size="13" />
            </NuxtLink>
            <button type="button" class="btn btn-ghost btn-sm" @click="startEdit(post)">
              <AppIcon name="pencil" :size="13" /> Düzenle
            </button>
            <button type="button" class="btn btn-danger btn-sm" aria-label="Yazıyı sil" @click="remove(post)">
              <AppIcon name="trash" :size="13" />
            </button>
          </div>
        </div>
      </div>

      <div v-else class="px-5 py-12 text-center text-sm text-mist-500">
        Henüz yazı yok. İlk yazını oluşturarak başla.
      </div>
    </div>
  </div>
</template>
