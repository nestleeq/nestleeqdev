<script setup lang="ts">
import type { SiteSettings } from '#shared/types'

definePageMeta({ middleware: 'admin', layout: 'admin' })

const { data: settings, refresh } = await useFetch<SiteSettings>('/api/admin/settings', { server: false })

const saving = ref(false)
const error = ref('')
const notice = ref('')

const form = reactive<SiteSettings>({
  name: '',
  brand: '',
  title: '',
  tagline: '',
  bio: '',
  email: '',
  location: '',
  github: '',
  x: '',
  linkedin: '',
  instagram: '',
  availability: '',
})

watch(
  settings,
  (value) => {
    if (value) Object.assign(form, value)
  },
  { immediate: true },
)

async function save() {
  if (saving.value) return
  saving.value = true
  error.value = ''
  try {
    const updated = await $fetch<SiteSettings>('/api/admin/settings', {
      method: 'PUT',
      body: { ...form },
    })
    Object.assign(form, updated)
    await refresh()
    notice.value = 'Ayarlar kaydedildi.'
    window.setTimeout(() => (notice.value = ''), 3500)
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">Yapılandırma</p>
        <h1 class="mt-2 font-display text-3xl font-semibold tracking-tight">Ayarlar</h1>
        <p class="mt-2 text-sm text-mist-400">Sitenin kimliği, iletişim bilgileri ve bağlantıları.</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" :disabled="saving" @click="save">
        <AppIcon name="save" :size="14" /> {{ saving ? 'Kaydediliyor...' : 'Kaydet' }}
      </button>
    </div>

    <div class="mt-5 space-y-3">
      <p v-if="notice" class="rounded-xl border border-mint-400/25 bg-mint-400/10 px-4 py-2.5 text-sm text-mint-300">{{ notice }}</p>
      <p v-if="error" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">{{ error }}</p>
    </div>

    <form class="mt-5 space-y-4" @submit.prevent="save">
      <section class="card p-6">
        <h2 class="font-display text-lg font-semibold">Kimlik</h2>
        <p class="mt-1 text-xs text-mist-500">Sitede görünen isim ve başlık bilgileri.</p>

        <div class="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label for="s-name" class="label">İsim</label>
            <input id="s-name" v-model="form.name" required maxlength="60" class="field" placeholder="Kerem" />
          </div>
          <div>
            <label for="s-brand" class="label">Marka</label>
            <input id="s-brand" v-model="form.brand" required maxlength="40" class="field" placeholder="nestleeq" />
          </div>
          <div class="sm:col-span-2">
            <label for="s-title" class="label">Başlık</label>
            <input id="s-title" v-model="form.title" required maxlength="120" class="field" placeholder="Frontend geliştirici & ..." />
          </div>
          <div class="sm:col-span-2">
            <label for="s-availability" class="label">Durum</label>
            <input id="s-availability" v-model="form.availability" maxlength="80" class="field" placeholder="Yeni projelere açık" />
            <p class="mt-1.5 text-[11px] text-mist-500">Ana sayfadaki yeşil noktanın yanında görünür.</p>
          </div>
        </div>
      </section>

      <section class="card p-6">
        <h2 class="font-display text-lg font-semibold">Hakkında</h2>
        <p class="mt-1 text-xs text-mist-500">Hero ve hakkımda bölümlerinde kullanılan metinler.</p>

        <div class="mt-5 space-y-5">
          <div>
            <label for="s-tagline" class="label">Slogan</label>
            <input id="s-tagline" v-model="form.tagline" maxlength="240" class="field" placeholder="Kısa bir tanıtım cümlesi" />
          </div>
          <div>
            <label for="s-bio" class="label">Biyografi</label>
            <textarea id="s-bio" v-model="form.bio" rows="5" maxlength="2000" class="field resize-y" placeholder="Kendinden bahset..." />
          </div>
        </div>
      </section>

      <section class="card p-6">
        <h2 class="font-display text-lg font-semibold">İletişim</h2>
        <p class="mt-1 text-xs text-mist-500">Form ve alt bilgide görünen bilgiler.</p>

        <div class="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label for="s-email" class="label">E-posta</label>
            <input id="s-email" v-model="form.email" type="email" maxlength="160" class="field" placeholder="merhaba@ornek.dev" />
          </div>
          <div>
            <label for="s-location" class="label">Konum</label>
            <input id="s-location" v-model="form.location" maxlength="120" class="field" placeholder="İstanbul, Türkiye" />
          </div>
        </div>
      </section>

      <section class="card p-6">
        <h2 class="font-display text-lg font-semibold">Bağlantılar</h2>
        <p class="mt-1 text-xs text-mist-500">Boş bırakılan bağlantılar sitede görünmez. Şemasız adresler https:// ile tamamlanır.</p>

        <div class="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label for="s-github" class="label">GitHub</label>
            <input id="s-github" v-model="form.github" maxlength="300" class="field" placeholder="github.com/nestleeq" />
          </div>
          <div>
            <label for="s-x" class="label">X</label>
            <input id="s-x" v-model="form.x" maxlength="300" class="field" placeholder="x.com/nestleeq" />
          </div>
          <div>
            <label for="s-linkedin" class="label">LinkedIn</label>
            <input id="s-linkedin" v-model="form.linkedin" maxlength="300" class="field" placeholder="linkedin.com/in/nestleeq" />
          </div>
          <div>
            <label for="s-instagram" class="label">Instagram</label>
            <input id="s-instagram" v-model="form.instagram" maxlength="300" class="field" placeholder="instagram.com/nestleeq" />
          </div>
        </div>
      </section>

      <div class="flex items-center gap-2">
        <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
          <AppIcon name="save" :size="14" /> {{ saving ? 'Kaydediliyor...' : 'Kaydet' }}
        </button>
        <span class="text-xs text-mist-500">Değişiklikler kaydettiğinde hemen yayına girer.</span>
      </div>
    </form>

    <div class="mt-6 flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-xs leading-relaxed text-mist-500">
      <AppIcon name="alert" :size="15" class="mt-0.5 shrink-0" />
      <p>
        Admin giriş bilgileri bu panelden değil, ortam değişkenlerinden yönetilir:
        <code class="font-mono text-mist-300">NUXT_ADMIN_USERNAME</code> ve
        <code class="font-mono text-mist-300">NUXT_ADMIN_PASSWORD</code>.
      </p>
    </div>
  </div>
</template>
