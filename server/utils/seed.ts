import type { SiteData } from '#shared/types'

export function createSeedData(): SiteData {
  const now = new Date()
  const daysAgo = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString()

  return {
    settings: {
      name: 'Kerem',
      brand: 'nestleeq',
      title: 'Frontend geliştirici & açık kaynak meraklısı',
      tagline:
        'Modern web arayüzleri tasarlıyor, Nuxt ve TypeScript ile hızlı, zarif ve erişilebilir ürünler geliştiriyorum.',
      bio:
        'Merhaba! Ben Kerem, nam-ı diğer nestleeq. Arayüz tasarımı ile frontend geliştirmeyi bir arada seviyorum: güzel görünen kadar hızlı ve erişilebilir olan şeyler üretmek. Çoğunlukla Nuxt, Vue ve TypeScript ile çalışıyor; boş zamanlarımda açık kaynak projelere katkı veriyor ve denemelerimi bu blogda yazıyorum.',
      email: 'merhaba@nestleeq.dev',
      location: 'İstanbul, Türkiye',
      github: 'https://github.com/nestleeq',
      x: 'https://x.com/nestleeq',
      linkedin: 'https://linkedin.com/in/nestleeq',
      instagram: 'https://instagram.com/nestleeq',
      availability: 'Yeni projelere açık',
    },
    projects: [
      {
        id: 'prj_nestleeq_dev',
        title: 'nestleeq.dev',
        description:
          'Bu site: Nuxt 4, Tailwind CSS ve Nitro API route\'larıyla geliştirilmiş kişisel portfolyo, blog ve yönetim paneli. Vercel üzerinde yayında.',
        tags: ['Nuxt 4', 'Vue', 'Tailwind CSS', 'Vercel'],
        url: 'https://nestleeq.dev',
        repo: 'https://github.com/nestleeq/nestleeqdev',
        year: '2026',
        featured: true,
        createdAt: daysAgo(2),
      },
      {
        id: 'prj_lumen_ui',
        title: 'Lumen UI',
        description:
          'Vue 3 için erişilebilirlik odaklı, tema desteği olan hafif komponent kütüphanesi. Karanlık mod ve klavye navigasyonu ilk günden dahil.',
        tags: ['Vue', 'TypeScript', 'Açık kaynak'],
        url: '',
        repo: 'https://github.com/nestleeq',
        year: '2026',
        featured: true,
        createdAt: daysAgo(18),
      },
      {
        id: 'prj_discord_toolkit',
        title: 'discord-toolkit',
        description:
          'Discord botları için komut yükleyici, izin yardımcıları ve hazır event iskeleti sunan küçük bir araç seti.',
        tags: ['Node.js', 'TypeScript', 'Discord.js'],
        url: '',
        repo: 'https://github.com/nestleeq',
        year: '2025',
        featured: true,
        createdAt: daysAgo(64),
      },
      {
        id: 'prj_cli_forge',
        title: 'cli-forge',
        description:
          'Terminalden şablon seçip yeni proje iskeleti oluşturan komut satırı aracı; git init, ilk commit ve README üretimi tek komutta.',
        tags: ['CLI', 'Node.js', 'DX'],
        url: '',
        repo: 'https://github.com/nestleeq',
        year: '2025',
        featured: false,
        createdAt: daysAgo(120),
      },
    ],
    posts: [
      {
        id: 'pst_nuxt_4',
        slug: 'nuxt-4-ile-modern-web',
        title: 'Nuxt 4 ile modern web: neler değişti?',
        excerpt:
          'Yeni bir Nuxt projesine başlarken beni en çok heyecanlandıran değişiklikler: app/ klasörü, yeni data fetching alışkanlıkları ve server route\'lar.',
        tags: ['Nuxt', 'Vue', 'Frontend'],
        published: true,
        createdAt: daysAgo(4),
        updatedAt: daysAgo(3),
        content: `Yeni bir Nuxt projesine başlarken dosya yapısının nereye evrildiğini anlamak önemli. Bu yazıda kendi notlarımı topluyorum.

## app/ klasörü

Nuxt 4 ile uygulama kodu artık \`app/\` altında toplanıyor. \`pages\`, \`components\` ve \`layouts\` burada yaşarken; \`server/\`, \`public/\` ve \`shared/\` proje kökünde kalıyor. Büyük projelerde bu ayrım kafayı çok rahatlatıyor:

~~~
app/
  pages/
  components/
  layouts/
  assets/
server/
  api/
shared/
  types.ts
~~~

## Server route'ları

Bir endpoint eklemek için dosya oluşturmak yeterli. Örneğin \`server/api/health.get.ts\`:

~~~ts
export default defineEventHandler(() => {
  return { ok: true, at: new Date().toISOString() }
})
~~~

## Data fetching

\`useFetch\` hâlâ en pratik yol; ama \`useAsyncData\` ile anahtar vererek aynı isteği sayfa ve layout arasında paylaşmak, gereksiz çağrıları önlüyor.

## Sonuç

Nuxt 4, hem küçük denemeler hem de üretim siteleri için daha derli toplu bir başlangıç sunuyor. Bir sonraki yazıda bu siteyi Vercel'de nasıl yayınladığımı anlatacağım.`,
      },
      {
        id: 'pst_vercel_deploy',
        slug: 'vercel-de-nuxt-deploy',
        title: 'Vercel\'de Nuxt deploy etmenin en kısa yolu',
        excerpt:
          'GitHub deposunu bağla, ortam değişkenlerini gir, yayına al. Nuxt\'un Nitro katmanı Vercel\'i otomatik tanıyor.',
        tags: ['Vercel', 'DevOps', 'Nuxt'],
        published: true,
        createdAt: daysAgo(12),
        updatedAt: daysAgo(12),
        content: `Nuxt, \`nuxt build\` sırasında ortamı algılayıp doğru çıktıyı üretiyor. Vercel tarafında yapman gerekenler oldukça az.

## 1. Depoyu bağla

Vercel panelinde **Add New → Project** diyerek GitHub deponu seç. Framework olarak Nuxt otomatik algılanır.

## 2. Ortam değişkenleri

Yönetim paneli için en az şunları ekle:

- \`NUXT_ADMIN_USERNAME\`
- \`NUXT_ADMIN_PASSWORD\`
- \`NUXT_SESSION_SECRET\`
- \`NUXT_UPSTASH_URL\` ve \`NUXT_UPSTASH_TOKEN\` (kalıcı içerik için, opsiyonel)

## 3. Deploy

Her \`main\` push'unda yeni deployment tetiklenir. Preview URL'leri ile değişiklikleri yayına almadan deneyebilirsin.

## İpucu

Admin panelinden yaptığın değişikliklerin Vercel'de kalıcı olması için Upstash Redis kullan; aksi halde fonksiyon örneği yeniden başladığında içerik seed haline döner.`,
      },
      {
        id: 'pst_open_source',
        slug: 'ilk-acik-kaynak-adimi',
        title: 'İlk açık kaynak adımı: küçük ama gerçek bir katkı',
        excerpt:
          'Dokümantasyon düzeltmesiyle başlayan bir katkı yolculuğu. Taslak notlarım.',
        tags: ['Açık kaynak', 'Notlar'],
        published: false,
        createdAt: daysAgo(1),
        updatedAt: daysAgo(1),
        content: `Bu yazı henüz taslak. Açık kaynak projeye ilk PR'ımı atarken öğrendiklerimi toparlıyorum.

## Notlar

- Küçük bir dokümantasyon düzeltmesi bile değerli.
- Issue'yu okumadan kod yazmaya başlamamak.
- Review yorumlarını kişisel algılamamak.

Devam edecek...`,
      },
    ],
    messages: [],
  }
}
