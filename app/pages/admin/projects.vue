<script setup lang="ts">
import type { Project } from '#shared/types'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { data: projects, refresh } = await useFetch<Project[]>('/api/admin/projects', { server: false })

const editing = ref<Project | null>(null)
const showForm = ref(false)
const saving = ref(false)
const error = ref('')
const notice = ref('')

const form = reactive({
  title: '',
  description: '',
  tags: '',
  url: '',
  repo: '',
  year: String(new Date().getFullYear()),
  featured: false,
})

function closeForm() {
  showForm.value = false
  editing.value = null
  error.value = ''
}

function startCreate() {
  editing.value = null
  Object.assign(form, {
    title: '',
    description: '',
    tags: '',
    url: '',
    repo: '',
    year: String(new Date().getFullYear()),
    featured: false,
  })
  error.value = ''
  showForm.value = true
}

function startEdit(project: Project) {
  editing.value = project
  Object.assign(form, {
    title: project.title,
    description: project.description,
    tags: project.tags.join(', '),
    url: project.url,
    repo: project.repo,
    year: project.year,
    featured: project.featured,
  })
  error.value = ''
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
      await $fetch(`/api/admin/projects/${editing.value.id}`, { method: 'PUT', body })
    } else {
      await $fetch('/api/admin/projects', { method: 'POST', body })
    }
    await refresh()
    flash(editing.value ? 'Proje güncellendi.' : 'Proje eklendi.')
    closeForm()
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    saving.value = false
  }
}

async function remove(project: Project) {
  if (!window.confirm(`"${project.title}" silinsin mi? Bu işlem geri alınamaz.`)) return
  try {
    await $fetch(`/api/admin/projects/${project.id}`, { method: 'DELETE' })
    await refresh()
    flash('Proje silindi.')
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
        <h1 class="mt-2 font-display text-3xl font-semibold tracking-tight">Projeler</h1>
        <p class="mt-2 text-sm text-mist-400">Portfolyoda görünen projeleri yönet.</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" @click="showForm ? closeForm() : startCreate()">
        <AppIcon :name="showForm ? 'close' : 'plus'" :size="14" />
        {{ showForm ? 'Kapat' : 'Yeni proje' }}
      </button>
    </div>

    <div class="mt-5 space-y-3">
      <p v-if="notice" class="rounded-xl border border-mint-400/25 bg-mint-400/10 px-4 py-2.5 text-sm text-mint-300">{{ notice }}</p>
      <p v-if="error && !showForm" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">{{ error }}</p>
    </div>

    <form v-if="showForm" class="card mt-5 space-y-5 p-6" @submit.prevent="save">
      <div class="flex items-center justify-between">
        <h2 class="font-display text-lg font-semibold">{{ editing ? 'Projeyi düzenle' : 'Yeni proje' }}</h2>
        <span v-if="editing" class="font-mono text-[11px] text-mist-500">{{ editing.id }}</span>
      </div>

      <div>
        <label for="p-title" class="label">Başlık</label>
        <input id="p-title" v-model="form.title" required maxlength="80" class="field" placeholder="Proje adı" />
      </div>

      <div>
        <label for="p-desc" class="label">Açıklama</label>
        <textarea id="p-desc" v-model="form.description" required maxlength="600" rows="3" class="field resize-y" placeholder="Kısa bir açıklama..." />
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="p-tags" class="label">Etiketler</label>
          <input id="p-tags" v-model="form.tags" class="field" placeholder="Nuxt, Vue, TypeScript" />
          <p class="mt-1.5 text-[11px] text-mist-500">Virgülle ayır.</p>
        </div>
        <div>
          <label for="p-year" class="label">Yıl</label>
          <input id="p-year" v-model="form.year" inputmode="numeric" maxlength="4" class="field" placeholder="2026" />
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="p-url" class="label">Canlı bağlantı</label>
          <input id="p-url" v-model="form.url" class="field" placeholder="https://..." />
        </div>
        <div>
          <label for="p-repo" class="label">Depo bağlantısı</label>
          <input id="p-repo" v-model="form.repo" class="field" placeholder="https://github.com/..." />
        </div>
      </div>

      <label class="inline-flex cursor-pointer items-center gap-2.5 text-sm text-mist-300">
        <input v-model="form.featured" type="checkbox" class="h-4 w-4 accent-mint-400" />
        Ana sayfada öne çıkar
      </label>

      <p v-if="error" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">{{ error }}</p>

      <div class="flex items-center gap-2 border-t border-white/8 pt-5">
        <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
          <AppIcon name="save" :size="14" /> {{ saving ? 'Kaydediliyor...' : 'Kaydet' }}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" @click="closeForm">Vazgeç</button>
      </div>
    </form>

    <div class="card mt-5 overflow-hidden">
      <div class="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
        <h2 class="text-sm font-medium text-mist-300">Tüm projeler</h2>
        <span class="chip py-0.5">{{ projects?.length ?? 0 }}</span>
      </div>

      <div v-if="projects?.length">
        <div
          v-for="project in projects"
          :key="project.id"
          class="flex flex-col gap-3 border-b border-white/8 px-5 py-4 last:border-0 sm:flex-row sm:items-center"
        >
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <p class="font-medium">{{ project.title }}</p>
              <span v-if="project.featured" class="chip chip-mint py-0 text-[10px]">
                <AppIcon name="star" :size="10" /> Öne çıkan
              </span>
              <span v-if="project.year" class="font-mono text-[11px] text-mist-500">{{ project.year }}</span>
            </div>
            <p class="mt-1 line-clamp-1 text-xs text-mist-400">{{ project.description }}</p>
          </div>
          <div class="flex shrink-0 gap-2">
            <button type="button" class="btn btn-ghost btn-sm" @click="startEdit(project)">
              <AppIcon name="pencil" :size="13" /> Düzenle
            </button>
            <button type="button" class="btn btn-danger btn-sm" aria-label="Projeyi sil" @click="remove(project)">
              <AppIcon name="trash" :size="13" />
            </button>
          </div>
        </div>
      </div>

      <div v-else class="px-5 py-12 text-center text-sm text-mist-500">
        Henüz proje yok. İlk projeni ekleyerek başla.
      </div>
    </div>
  </div>
</template>
