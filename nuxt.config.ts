import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  css: [
    '@fontsource-variable/inter',
    '@fontsource-variable/space-grotesk',
    '~/assets/css/main.css',
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'nestleeq',
      titleTemplate: '%s · nestleeq',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#05070a' },
        { name: 'color-scheme', content: 'dark' },
        {
          name: 'description',
          content: 'Kerem (nestleeq) — frontend geliştirici, tasarım meraklısı ve açık kaynak katkıcısı. Projeler, yazılar ve iletişim.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'nestleeq' },
        { property: 'og:description', content: 'Frontend geliştirici, tasarım meraklısı ve açık kaynak katkıcısı.' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  runtimeConfig: {
    adminUsername: 'admin',
    adminPassword: 'nestleeq',
    sessionSecret: 'dev-only-secret-change-me',
    upstashUrl: '',
    upstashToken: '',
    public: {
      siteUrl: '',
    },
  },

  nitro: {
    routeRules: {
      '/api/**': { cors: false },
    },
  },
})
