<script setup lang="ts">
const { data: site } = await useSiteData()
const settings = computed(() => site.value?.settings)

const form = reactive({ name: '', email: '', message: '' })
const state = ref<'idle' | 'sending' | 'sent'>('idle')
const error = ref('')

async function submit() {
  if (state.value === 'sending') return
  error.value = ''
  state.value = 'sending'
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...form } })
    state.value = 'sent'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (err) {
    error.value = errorMessage(err)
    state.value = 'idle'
  }
}

useSeoMeta({
  title: 'İletişim',
  description: 'Bir proje fikri, soru ya da merhaba için bana yaz.',
})
</script>

<template>
  <div class="container-page pt-32 sm:pt-40">
    <div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.25em] text-mint-400">İletişim</p>
        <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Bir şey <span class="gradient-text">yazalım mı?</span>
        </h1>
        <p class="mt-4 max-w-md text-base leading-relaxed text-mist-400">
          Proje fikri, iş birliği ya da sadece merhaba... Formu doldur, en kısa sürede dönüş yapayım.
        </p>

        <div class="mt-8 space-y-4 text-sm">
          <a v-if="settings?.email" :href="`mailto:${settings.email}`" class="flex items-center gap-3 text-mist-300 transition-colors hover:text-mint-300">
            <span class="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/4">
              <AppIcon name="mail" :size="15" />
            </span>
            {{ settings.email }}
          </a>
          <p v-if="settings?.location" class="flex items-center gap-3 text-mist-300">
            <span class="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/4">
              <AppIcon name="map-pin" :size="15" />
            </span>
            {{ settings.location }}
          </p>
          <a v-if="settings?.github" :href="settings.github" target="_blank" rel="noopener" class="flex items-center gap-3 text-mist-300 transition-colors hover:text-mint-300">
            <span class="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/4">
              <AppIcon name="github" :size="15" />
            </span>
            GitHub üzerinde {{ settings.github.replace(/^https?:\/\/(www\.)?github\.com\//, '@') }}
          </a>
        </div>
      </div>

      <div class="card p-6 sm:p-8">
        <form v-if="state !== 'sent'" class="space-y-5" @submit.prevent="submit">
          <div class="grid gap-5 sm:grid-cols-2">
            <div>
              <label for="name" class="label">İsim</label>
              <input id="name" v-model="form.name" required minlength="2" maxlength="80" class="field" placeholder="Adın" />
            </div>
            <div>
              <label for="email" class="label">E-posta</label>
              <input id="email" v-model="form.email" type="email" required maxlength="160" class="field" placeholder="ornek@mail.com" />
            </div>
          </div>

          <div>
            <label for="message" class="label">Mesaj</label>
            <textarea
              id="message"
              v-model="form.message"
              required
              minlength="10"
              maxlength="5000"
              rows="7"
              class="field resize-y"
              placeholder="Aklındakini anlat..."
            />
          </div>

          <p v-if="error" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {{ error }}
          </p>

          <div class="flex items-center justify-between gap-4">
            <p class="text-xs text-mist-500">Bilgilerin sadece sana dönüş yapmak için kullanılır.</p>
            <button type="submit" class="btn btn-primary shrink-0" :disabled="state === 'sending'">
              {{ state === 'sending' ? 'Gönderiliyor...' : 'Mesajı gönder' }}
              <AppIcon v-if="state !== 'sending'" name="send" :size="14" />
            </button>
          </div>
        </form>

        <div v-else class="py-10 text-center">
          <div class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-mint-400/15 text-mint-300">
            <AppIcon name="check" :size="26" />
          </div>
          <h2 class="mt-5 font-display text-2xl font-semibold">Mesajın bana ulaştı!</h2>
          <p class="mt-2 text-sm text-mist-400">En kısa sürede dönüş yapacağım. İlgin için teşekkürler.</p>
          <button type="button" class="btn btn-ghost btn-sm mt-6" @click="state = 'idle'">
            Yeni mesaj yaz
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
