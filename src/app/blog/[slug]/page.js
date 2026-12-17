import Link from "next/link";
import { FiArrowLeft, FiCalendar, FiClock, FiUser } from "react-icons/fi";
import { getAllPosts, getPostBySlug } from "@/data/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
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
          <h1 className="text-4xl font-bold text-on-surface mb-4">Page Not Found</h1>
          <p className="text-on-surface-variant mb-8">
            The article you are looking for could not be found.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-container"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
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
    <main className="flex-grow max-w-4xl mx-auto px-margin md:px-margin-md w-full py-space-xl md:py-space-2xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Back to Blog */}
      <nav className="mb-space-lg">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface-container/70 border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary/40 font-code-inline text-code-inline transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>
      </nav>

      <article className="flex flex-col gap-space-xl">
        {/* Article Header */}
        <header className="flex flex-col gap-space-md pb-space-lg border-b border-outline-variant/30">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-surface-container border border-outline-variant/30">
            <span className="font-label-mono-caps text-label-mono-caps text-primary tracking-widest uppercase">
              Journal // Technical Article
            </span>
          </div>

          <h1 className="font-headline-lg text-headline-lg-mobile md:text-[2.5rem] md:leading-[1.2] font-bold text-on-surface tracking-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          )}

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-3 pt-space-xs font-label-mono-sm text-label-mono-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-low border border-outline-variant/25 text-on-surface">
              <FiUser className="w-3.5 h-3.5 text-primary" />
              Koray Özdemir
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-low border border-outline-variant/25">
              <FiCalendar className="w-3.5 h-3.5 text-primary" />
              {post.date}
            </span>
            {post.readTime && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-container-low border border-outline-variant/25 text-tertiary">
                <FiClock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            )}
          </div>
        </header>

        {/* Article Content */}
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Article Footer CTA */}
        <footer className="mt-space-lg rounded-xl bg-surface-container/60 backdrop-blur-md border border-outline-variant/30 p-space-lg flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
          <div className="flex flex-col gap-1">
            <span className="font-label-mono-caps text-label-mono-caps text-primary uppercase tracking-wider">
              Written by Koray Özdemir
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Full-Stack Software Engineer building with Next.js, React, TypeScript, Node.js, and Rust.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary/40 font-code-inline text-code-inline transition-colors"
            >
              All Articles
            </Link>
            <Link
              href="/#contact"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary-container to-secondary-container text-white font-code-inline text-code-inline font-semibold hover:opacity-95 transition-opacity"
            >
              Get in Touch
            </Link>
          </div>
        </footer>
      </article>
    </main>
  );
}
