import Link from "next/link";
import { FiArrowLeft, FiClock } from "react-icons/fi";
import { posts, getPostBySlug } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Yazı Bulunamadı",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <main className="flex-grow max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg w-full py-space-2xl">
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold text-on-surface mb-4">Sayfa Bulunamadı</h1>
          <p className="text-on-surface-variant mb-8">Aradığınız makale bulunamadı.</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-container"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Blog Sayfasına Dön</span>
          </Link>
        </div>
      </main>
    );
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `https://www.korayozdemir.dev/blog/${post.slug}`,
    author: {
      "@type": "Person",
      "@id": "https://www.korayozdemir.dev/#person",
      name: "Koray Özdemir",
      url: "https://www.korayozdemir.dev",
    },
  };

  return (
    <main className="flex-grow max-w-2xl mx-auto px-margin md:px-margin-md lg:px-margin-lg w-full py-space-xl md:py-space-2xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* Back to Blog */}
      <nav className="mb-space-lg">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-container font-code-inline text-code-inline"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Blog&apos;a Dön</span>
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
          <div className="flex items-center gap-space-lg text-xs text-outline-variant shrink-0">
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
  );
}
