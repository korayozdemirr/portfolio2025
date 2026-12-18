---
title: "Why Your Next.js Dark Mode Might Be Hiding Your Site from Google (And How to Fix It)"
excerpt: "How a single 'if (!mounted) return null' guard in a ThemeProvider silently breaks Next.js SSR, hurts Core Web Vitals, and wipes out your Google Search Console impressions—plus the clean Next.js 15 fix."
date: "2026-12-19"
readTime: "7 min read"
---

You ship a fast **Next.js 15** application, connect **Google Search Console**, and wait for organic impressions to roll in. Days later, you export your Search Console report and find almost nothing—zero blog pages indexed, zero long-tail technical queries, and only a single brand impression for your name.

When I audited my own portfolio at **korayozdemir.dev** (Koray Özdemir / Koray Ozdemir), the culprit was not a `noindex` tag or a broken `robots.txt`. It was a six-line hydration workaround sitting inside my root theme wrapper:

```jsx
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
if (!mounted) return null;
```

That single guard is copied across thousands of React and Next.js repositories to silence `next-themes` hydration warnings. When placed around a small theme-toggle icon, it is harmless. When placed around `{children}` at the root of your application, **it turns off Server-Side Rendering for your entire site**.

![The Mounted Guard Trap vs True Server-Side Rendering in Next.js 15](/blog/nextjs-seo-ssr-fix/ssr-vs-csr-seo.svg)

## 1. What Actually Happens Under the Hood

During `next build` or a server request, React renders your component tree on the server where `useEffect` never runs. That means `mounted` stays `false`, and your root wrapper returns `null`.

Here is what the browser and search crawlers actually receive on the initial HTTP response:

- **Empty Body HTML:** All headings (`<h1>`, `<h2>`), internal `<Link>` tags, and article paragraphs are missing from the initial HTML payload.
- **Slower Largest Contentful Paint (LCP):** Visitors stare at a blank background until JavaScript downloads, parses, hydrates, and triggers a second client-side render pass.
- **Delayed Search & AI Indexing:** While Googlebot can eventually execute JavaScript in a deferred rendering queue, non-JS crawlers, social preview scrapers, and AI search agents only see an empty shell.

## 2. The Clean Next.js 15 Fix (`suppressHydrationWarning`)

`next-themes` injects a tiny inline script into `<head>` to apply the `.dark` or `.light` class to `<html>` before first paint. The only mismatch React complains about is that `class` attribute on the `<html>` element itself—not your page content.

Instead of blocking `{children}` until mount, remove the `mounted` guard completely from your `ThemeProviderWrapper`:

```jsx
"use client";

import { ThemeProvider } from "next-themes";

export default function ThemeProviderWrapper({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
    >
      {children}
    </ThemeProvider>
  );
}
```

Then add `suppressHydrationWarning` to `<html>` in `src/app/layout.js` (note: React only applies `suppressHydrationWarning` one level deep, so hydration warnings inside your actual components remain intact):

```jsx
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body>
        <ThemeProviderWrapper>{children}</ThemeProviderWrapper>
      </body>
    </html>
  );
}
```

If you have a theme-toggle button whose icon depends on `resolvedTheme`, guard **only that 24×24px button** with a `mounted` check—never the page layout or `{children}`.

## 3. Completing the Technical SEO Stack in App Router

Fixing SSR ensures crawlers read your HTML immediately, but three additional Next.js App Router patterns turn a developer portfolio into a well-indexed technical site:

### Static Blog Generation (`generateStaticParams` + `generateMetadata`)

Keep your Markdown blog routes (`src/app/blog/[slug]/page.js`) as **Server Components** rather than marking the page `"use client"`. Parse your `.md` frontmatter on the server and export dynamic metadata and canonical URLs per article:

```jsx
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}
```

### Auto-Synced `sitemap.js`

Avoid hardcoding stale routes in `src/app/sitemap.js`. Derive your sitemap entries directly from the same `getAllPosts()` helper that powers `/blog`, so every new Markdown post is automatically discoverable as soon as you deploy.

### Entity Disambiguation with `Person` & `BlogPosting` JSON-LD

If you share your name with professionals in other industries, Google relies on structured data to connect your domain, GitHub, LinkedIn, and technical articles into a single entity. Embedding a `schema.org` `@graph` with `Person` (including `alternateName` for ASCII spelling variations like *Koray Ozdemir* alongside *Koray Özdemir*) and `BlogPosting` gives search engines unambiguous context:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Koray Özdemir",
  "alternateName": "Koray Ozdemir",
  "jobTitle": "Full-Stack Software Engineer",
  "url": "https://www.korayozdemir.dev",
  "sameAs": [
    "https://github.com/korayozdemirr",
    "https://linkedin.com/in/korayozdemir"
  ]
}
```

## Key Takeaways

1. **Never wrap `{children}` in `if (!mounted) return null`.** Use `suppressHydrationWarning` on `<html>` and keep your pages server-rendered.
2. **Inspect initial HTML with `curl -s https://your-site.dev | grep "<h1"`.** If your headline is missing from raw `curl` output, crawlers and LCP are paying the price.
3. **Pair SSG Markdown routes with `sitemap.js` and JSON-LD** so every article builds topical authority from day one.
