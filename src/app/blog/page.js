import Link from "next/link";
import { FiClock, FiFileText } from "react-icons/fi";
import { getAllPosts } from "@/data/posts";

export const metadata = {
  title: "Blog",
  description:
    "Articles on software engineering, Next.js, React, TypeScript, and lessons learned while building projects.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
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
            Notes on my development workflow, new technologies I&apos;m exploring, and lessons from building projects.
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
                Article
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
  );
}
