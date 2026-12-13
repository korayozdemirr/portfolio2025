# Koray Özdemir — Full-Stack Developer Portfolio

Modern, performans odaklı bir full-stack geliştirici portfolyo sitesi. Next.js 15, React 19, TypeScript ve Tailwind CSS ile geliştirilmiştir.

## Özellikler

- ✅ **Next.js 15 App Router** — Server Components ve streaming desteği
- ✅ **React 19** — Modern React özellikleri
- ✅ **TypeScript** — Tip güvenli geliştirme
- ✅ **Tailwind CSS** — Utility-first stil yapısı
- ✅ **Framer Motion** — Akıcı animasyonlar
- ✅ **SEO Optimizasyonu** — Meta etiketleri, Open Graph, Twitter kartları
- ✅ **Sitemap & Robots.txt** — Arama motoru dostu yapı
- ✅ **Google Site Verification** — Search Console doğrulama
- ✅ **Dark Mode** — Karanlık tema arayüzü
- ✅ **Responsive Tasarım** — Mobil ve masaüstü uyumlu
- ✅ **Blog Sistemi** — Makale listesi ve detay sayfaları
- ✅ **Glassmorphism** — Modern cam efektli arayüz

## Teknoloji Yığını

| Katman | Teknolojiler |
|--------|-------------|
| Frontend | React 19, Next.js 15, TypeScript, Tailwind CSS |
| Animasyon | Framer Motion |
| Font | Geist Sans, Geist Mono, Inter |
| İkonlar | React Icons (Font Awesome) |
| Dağıtım | Vercel |

## Kurulum

### Gereksinimler
- Node.js 18+
- npm, yarn, pnpm veya bun

### Adımlar

```bash
# Depoyu klonla
git clone https://github.com/korayozdemirr/portfolio2025.git

# Klasöre gir
cd portfolio2025

# Bağımlılıkları yükle
npm install
# veya
yarn install
# veya
pnpm install

# Geliştirme sunucusunu başlat
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

Tarayıcıdan [http://localhost:3000](http://localhost:3000) adresine gir.

## Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Geliştirme sunucusunu başlatır (Turbopack ile) |
| `npm run build` | Üretim derlemesini oluşturur |
| `npm run start` | Üretim sunucusunu başlatır |
| `npm run lint` | ESLint ile kod denetimi yapar |

## Proje Yapısı

```
portfolio2025/
├── public/
│   ├── og-image.svg          # Sosyal medya önizleme görseli
│   ├── projects/             # Proje görselleri
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.js         # Kök layout ve metadata
│   │   ├── page.js           # Ana sayfa
│   │   ├── sitemap.js        # Sitemap.xml
│   │   ├── robots.js         # Robots.txt
│   │   ├── blog/
│   │   │   ├── page.js       # Blog listesi
│   │   │   └── [slug]/page.js # Makale detayı
│   │   ├── ClientWrapper.js
│   │   ├── ThemeProviderWrapper.js
│   │   └── globals.css
│   └── components/
│       ├── Header.js         # Navigasyon çubuğu
│       ├── Footer.js         # Altbilgi
│       ├── Contact.js        # İletişim formu
│       ├── ProjectCard.js    # Proje kartı
│       ├── Skills.js         # Beceriler bölümü
│       └── AnimatedSection.js
├── tailwind.config.mjs
├── next.config.mjs
├── package.json
└── README.md
```

## Sayfalar

- `/` — Ana sayfa (Hakkında, Projeler, Beceriler, İletişim)
- `/blog` — Blog yazıları listesi
- `/blog/[slug]` — Belirli bir makalenin detayı
- `/sitemap.xml` — Arama motorları için site haritası
- `/robots.txt` — Tarama kuralları

## Dağıtım

Proje [Vercel](https://vercel.com) üzerinden dağıtılmaktadır. GitHub deposuna push yaptığınızda Vercel otomatik olarak yeni sürümü derleyip yayına alır.

## İletişim

- **Web:** https://www.korayozdemir.dev
- **GitHub:** https://github.com/korayozdemirr
- **LinkedIn:** https://linkedin.com/in/korayozdemir
- **E-posta:** korayozdemirdev@gmail.com

## Lisans

Bu proje kişisel portfolyo amaçlıdır. Kodları öğrenme ve ispirasyon için kullanabilirsiniz.
