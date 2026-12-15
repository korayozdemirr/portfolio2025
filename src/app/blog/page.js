"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FiArrowLeft, FiClock, FiFileText } from "react-icons/fi";

const posts = [
  {
    slug: "merhaba-dunya",
    title: "Merhaba Dünya! Portfolyo Sitemi Yeniledim",
    excerpt:
      "Next.js 15, React 19 ve Tailwind CSS ile hazırladığım yeni portfolyo sitem hakkında birkaç söz.",
    date: "2024-12-10",
    readTime: "5 dk",
  },
  {
    slug: "nextjs-app-router-ipuclari",
    title: "Next.js 15 App Router Performans İpuçları",
    excerpt:
      "Server Components, streaming ve caching ile sayfa yüklenme hızını nasıl artıracağınız.",
    date: "2024-11-25",
    readTime: "7 dk",
  },
  {
    slug: "react-ve-typescript-ile-giris",
    title: "React ve TypeScript ile Modern Frontend Geliştirme",
    excerpt: "Tip güvenli ve sürdürülebilir arayüzler oluşturmanın temel prensipleri.",
    date: "2024-11-15",
    readTime: "6 dk",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between relative">
      {/* Ambient Lights */}
      <div className="pointer-events-none fixed -top-40 left-1/4 w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[140px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-40 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[120px] -z-10" />

      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg w-full py-space-xl md:py-space-2xl flex flex-col gap-space-2xl">
        {/* Section Header */}
        <section className="flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm border-b border-outline-variant/20 pb-space-md">
            <div>
              <div className="font-label-mono-caps text-label-mono-caps text-primary tracking-widest uppercase mb-1">
                Journal // Articles
              </div>
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Blog
              </h1>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Geliştirme sürecim, öğrendiğim yeni şeyler ve projelerim hakkında yazılar.
            </p>
          </div>
        </section>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter lg:gap-gutter-lg">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl bg-surface-container/60 backdrop-blur-md border border-outline-variant/30 p-space-lg flex flex-col hover:border-primary/40 transition-all group"
            >
              <div className="flex items-center gap-2 mb-space-md">
                <FiFileText className="w-4 h-4 text-primary" />
                <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
                  Makale
                </span>
              </div>

              <h3 className="font-headline-md text-headline-md text-on-surface mb-space-sm group-hover:text-primary transition-colors">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-lg">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-space-sm border-t border-outline-variant/20 flex items-center justify-between text-xs text-outline-variant">
                <span className="flex items-center gap-1">
                  <FiClock className="w-3 h-3" />
                  {post.date}
                </span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}