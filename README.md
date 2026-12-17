# nestleeq.

Kişisel portfolyo, blog ve yönetim paneli. **Nuxt 4** ve **Tailwind CSS 4** ile geliştirildi, **Vercel** için hazır.

## Özellikler

- Nuxt 4 (`app/` dizin yapısı), Vue 3 ve TypeScript
- Tailwind CSS 4 ile özel tasarım sistemi
- SSR sayfalar: ana sayfa, projeler, blog, hakkımda, iletişim
- Markdown blog yazıları
- Şifre korumalı yönetim paneli (`/admin`): proje ve yazı yönetimi, gelen mesajlar, site ayarları
- HMAC imzalı oturum çerezi, giriş denemelerinde hız sınırı
- Nitro API route'ları
- Kalıcı depolama: Upstash Redis (yayında önerilir) veya yerel JSON dosyası
- Vercel'e tek tıkla deploy

## Teknolojiler

| Katman | Tercih |
| --- | --- |
| Framework | Nuxt 4 / Vue 3 |
| Dil | TypeScript |
| Stil | Tailwind CSS 4 |
| Sunucu | Nitro (Nuxt server route'ları) |
| Fontlar | Inter Variable, Space Grotesk Variable |
| Deploy | Vercel |

## Kurulum

Node.js 20.19+ (veya 22.12+) gerekir.

```bash
git clone https://github.com/nestleeq/nestleeqdev.git
cd nestleeqdev
npm install
```

`.env.example` dosyasını `.env` olarak kopyala ve değerleri düzenle:

```powershell
Copy-Item .env.example .env
```

Sonra geliştirme sunucusunu başlat:

```bash
npm run dev
```

Site: `http://localhost:3000` · Panel: `http://localhost:3000/admin`

> Geliştirme ortamındaki varsayılan giriş: `admin` / `nestleeq`. Üretimde `NUXT_ADMIN_PASSWORD` ayarlanmadan panele giriş yapılamaz.

## Ortam değişkenleri

| Değişken | Zorunlu | Açıklama |
| --- | --- | --- |
| `NUXT_ADMIN_USERNAME` | Hayır | Panel kullanıcı adı (varsayılan `admin`). |
| `NUXT_ADMIN_PASSWORD` | Üretimde evet | Panel şifresi. Varsayılanı değiştirmeden yayına alma. |
| `NUXT_SESSION_SECRET` | Önerilir | Oturum çerezini imzalayan gizli anahtar. Rastgele ve uzun olsun. |
| `NUXT_UPSTASH_URL` | Hayır | Upstash Redis REST adresi. |
| `NUXT_UPSTASH_TOKEN` | Hayır | Upstash Redis REST token'ı. |
| `NUXT_PUBLIC_SITE_URL` | Hayır | Sitenin yayındaki adresi. |

`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` ve `KV_REST_API_URL` / `KV_REST_API_TOKEN` isimleri de desteklenir (Vercel entegrasyonları bunları otomatik ekler).

Gizli anahtar üretmek için:

```bash
node -e "console.log(crypto.randomUUID() + crypto.randomUUID())"
```

## İçerik ve depolama

- **Geliştirmede:** İçerik ilk çalıştırmada seed veriden oluşturulur ve `.data/site.json` dosyasına yazılır.
- **Vercel'de:** Sunucu dosya sistemi kalıcı değildir. Kalıcı içerik için Vercel Marketplace üzerinden **Upstash for Redis** kurup `NUXT_UPSTASH_URL` ve `NUXT_UPSTASH_TOKEN` değişkenlerini ekle. Aksi hâlde panel değişiklikleri yalnızca geçici bellekte tutulur.
- Demo projeler, yazılar ve sosyal medya bağlantıları örnektir; `/admin` panelinden kendine göre düzenle.

## Vercel'e deploy

1. Depoyu GitHub'a gönder (aşağıdaki adımlar).
2. [vercel.com](https://vercel.com) → **Add New → Project** → depoyu seç.
3. Framework otomatik olarak Nuxt algılanır; build ayarlarına dokunma.
4. Ortam değişkenlerini ekle: `NUXT_ADMIN_USERNAME`, `NUXT_ADMIN_PASSWORD`, `NUXT_SESSION_SECRET`, (kalıcı içerik için) `NUXT_UPSTASH_URL`, `NUXT_UPSTASH_TOKEN`.
5. **Deploy**.

## GitHub'a yükleme

Depo boşsa:

```bash
git init
git add .
git commit -m "feat: nestleeq portfolyo, blog ve yönetim paneli"
git branch -M main
git remote add origin https://github.com/nestleeq/nestleeqdev.git
git push -u origin main
```

Push sırasında GitHub kullanıcı adı ve kişisel erişim token'ı (PAT) istenir. Token: GitHub → Settings → Developer settings → Personal access tokens.

## Proje yapısı

```
app/
  assets/css/main.css      # Tailwind teması ve ortak stiller
  components/              # Header, footer, kartlar, ikonlar
  composables/             # useAuth, useSiteData
  layouts/                 # default + admin
  middleware/admin.ts      # panel sayfası koruması
  pages/
    index.vue              # ana sayfa
    projects.vue
    blog/index.vue
    blog/[slug].vue
    about.vue
    contact.vue
    admin/                 # giriş, genel bakış, projeler, yazılar, mesajlar, ayarlar
  utils/                   # tarih / hata yardımcıları
server/
  api/                     # public + auth + admin endpoint'leri
  middleware/admin-guard.ts
  utils/                   # auth, store, seed, validation
shared/types.ts            # istemci ve sunucu arasında paylaşılan tipler
public/                    # favicon, robots.txt
```

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu (`http://localhost:3000`) |
| `npm run build` | Üretim derlemesi |
| `npm run preview` | Derlemeyi önizle |
| `npm run generate` | Statik üretim |

## Lisans

Bu proje kişisel kullanım için geliştirildi.
