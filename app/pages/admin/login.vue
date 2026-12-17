<script setup lang="ts">
definePageMeta({ layout: false })

const { user, fetchMe, login } = useAuth()
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')
const loading = ref(false)

onMounted(async () => {
  if (!user.value) await fetchMe()
  if (user.value) await navigateTo('/admin')
})

async function submit() {
  if (loading.value) return
  error.value = ''
  loading.value = true
  try {
    await login(username.value, password.value)
    await navigateTo('/admin')
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="grid min-h-screen bg-ink-950 lg:grid-cols-2">
    <div class="relative hidden overflow-hidden border-r border-white/8 lg:block">
      <div class="grid-bg absolute inset-0 opacity-60" />
      <div class="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-mint-400/15 blur-[110px]" />
      <div class="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-[110px]" />

      <div class="relative flex h-full flex-col justify-between p-10">
        <BrandLogo />

        <div>
          <p class="font-display text-4xl font-semibold leading-tight tracking-tight">
            Tasarım, kod ve<br />
            <span class="gradient-text">biraz takıntı.</span>
          </p>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-mist-400">
            Sitenin içeriğini buradan yönet: projeler, yazılar, mesajlar ve genel ayarlar.
          </p>
        </div>

        <p class="font-mono text-xs text-mist-500">nestleeq.dev · yönetim paneli</p>
      </div>
    </div>

    <div class="flex items-center justify-center px-5 py-16">
      <div class="w-full max-w-sm">
        <div class="lg:hidden">
          <BrandLogo />
        </div>

        <h1 class="mt-10 font-display text-3xl font-semibold tracking-tight lg:mt-0">Tekrar hoş geldin.</h1>
        <p class="mt-2 text-sm text-mist-400">Devam etmek için giriş yap.</p>

        <form class="mt-8 space-y-5" @submit.prevent="submit">
          <div>
            <label for="username" class="label">Kullanıcı adı</label>
            <input
              id="username"
              v-model="username"
              autocomplete="username"
              required
              class="field"
              placeholder="admin"
            />
          </div>

          <div>
            <label for="password" class="label">Şifre</label>
            <div class="relative">
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
                class="field pr-11"
                placeholder="••••••••"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-mist-500 transition-colors hover:text-mist-100"
                :aria-label="showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'"
                @click="showPassword = !showPassword"
              >
                <AppIcon :name="showPassword ? 'eye-off' : 'eye'" :size="16" />
              </button>
            </div>
          </div>

          <p v-if="error" class="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {{ error }}
          </p>

          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            {{ loading ? 'Giriş yapılıyor...' : 'Giriş yap' }}
            <AppIcon v-if="!loading" name="arrow-right" :size="15" />
          </button>
        </form>

        <p class="mt-6 text-xs leading-relaxed text-mist-500">
          Giriş bilgileri <code class="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[11px] text-mist-300">.env</code>
          dosyasındaki <code class="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[11px] text-mist-300">NUXT_ADMIN_USERNAME</code> ve
          <code class="rounded bg-white/6 px-1.5 py-0.5 font-mono text-[11px] text-mist-300">NUXT_ADMIN_PASSWORD</code> değerleridir.
        </p>

        <NuxtLink to="/" class="mt-8 inline-flex items-center gap-1.5 text-sm text-mist-400 transition-colors hover:text-mist-100">
          <AppIcon name="chevron-left" :size="14" /> Siteye dön
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
