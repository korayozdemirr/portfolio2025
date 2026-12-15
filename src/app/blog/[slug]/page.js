"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FiArrowLeft, FiClock } from "react-icons/fi";

export default function BlogPost() {
  const params = useParams();
  const posts = {
    'merhaba-dunya': {
      title: 'Merhaba Dünya! Portfolyo Sitemi Yeniledim',
      date: '2024-12-10',
      content: `
        <p>Merhaba, bu portfolyo sitesini Next.js 15, React 19 ve Tailwind CSS kullanarak sıfırdan yeniden yazdım.</p>
        <p>Hedefim, sadece bir vizit kartından ziyade, geliştirici olarak yer aldığım projelerimi ve yazdığım makaleleri tek bir yerde toplamak.</p>
        <p>Sitede şunları bulabilirsiniz:</p>
        <ul>
          <li>Proje çalışmaları ve case study'ler</li>
          <li>Kullandığım teknolojiler hakkında detaylı bilgi</li>
          <li>Geliştirici odaklı blog yazıları</li>
          <li>İletişim formu ve doğrudan erişim kanalları</li>
        </ul>
        <p>İyi okumalar dilerim.</p>
      `,
    },
    'nextjs-app-router-ipuclari': {
      title: 'Next.js 15 App Router Performans İpuçları',
      date: '2024-11-25',
      content: `
        <p>Next.js 15 ile birlikte App Router daha da kararlı hale geldi. Sunucu bileşenleri (Server Components), streaming ve caching gibi özelliklerle sayfa yüklenme hızını önemli ölçüde artırabilirsiniz.</p>
        <p>Burada dikkat etmeniz gereken bazı ipuçları var:</p>
        <ul>
          <li><strong>Server Components:</strong> Mümkün olduğunca veriyi sunucu tarafında çekin, istemciye daha az JavaScript gönderin.</li>
          <li><strong>Streaming:</strong> Loading ve Suspense ile içerik parça parça yüksin.</li>
          <li><strong>Image Optimization:</strong> next/image ile görselleri otomatik olarak optimize edin.</li>
          <li><strong>Metadata:</strong> Her sayfa için kendi metadata'nızı tanımlayın.</li>
        </ul>
      `,
    },
    'react-ve-typescript-ile-giris': {
      title: 'React ve TypeScript ile Modern Frontend Geliştirme',
      date: '2024-11-15',
      content: `
        <p>React ve TypeScript'in birleşimi, tip güvenli ve sürdürülebilir arayüzler oluşturmanızı sağlar.</p>
        <p>TypeScript ile prop'larınızı tanımlamak, çalışma zamanı hatalarını erken yakalamak ve kodunuzun okunabilirliğini artırmak mümkündür.</p>
        <p>Örnek bir component:</p>
        <pre><code>interface ButtonProps {\n  label: string;\n  onClick: () => void;\n}\n\nconst Button: React.FC<ButtonProps> = ({ label, onClick }) => {\n  return <button onClick={onClick}>{label}</button>;\n};</code></pre>
      `,
    },
  };

  const slug = Array.isArray(params.slug) ? params.slug.join("/") : params.slug;
  const post = posts[slug];

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col justify-between relative">
        <Header />
        <main className="flex-grow max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg w-full py-space-2xl">
          <div className="text-center py-20">
            <h1 className="text-4xl font-bold text-on-surface mb-4">Sayfa Bulunamadı</h1>
            <p className="text-on-surface-variant mb-8">Aradığınız makale bulunamadı.</p>
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:text-primary-container">
              <FiArrowLeft className="w-4 h-4" />
              <span>Blog Sayfasına Dön</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between relative">
      {/* Ambient Lights */}
      <div className="pointer-events-none fixed -top-40 left-1/4 w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[140px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-40 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[120px] -z-10" />

      <Header />

      <main className="flex-grow max-w-2xl mx-auto px-margin md:px-margin-md lg:px-margin-lg w-full py-space-xl md:py-space-2xl">
        {/* Back to Blog */}
        <nav className="mb-space-lg">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-container font-code-inline text-code-inline"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Blog'a Dön</span>
          </Link>
        </nav>

        <article className="flex flex-col gap-space-lg">
          {/* Meta */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md border-b border-outline-variant/20 pb-space-md">
            <div>
              <div className="font-label-mono-caps text-label-mono-caps text-primary tracking-widest uppercase mb-1">
                Journal
              </div>
              <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-on-surface tracking-tight">
                {post.title}
              </h1>
            </div>
            <div className="flex items-center gap-space-lg text-xs text-outline-variant">
              <span className="flex items-center gap-1">
                <FiClock className="w-3 h-3" />
                {post.date}
              </span>
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Content */}
          <div
            className="prose prose-invert max-w-none leading-relaxed text-on-surface-variant"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}