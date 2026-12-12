export default function BlogPage() {
  const posts = [
    {
      slug: 'merhaba-dunya',
      title: 'Merhaba Dünya! Portfolyo Sitemi Yeniledim',
      excerpt:
        'Next.js 15, React 19 ve Tailwind CSS ile hazırladığım yeni portfolyo sitem hakkında birkaç söz.',
      date: '2024-12-10',
    },
    {
      slug: 'nextjs-app-router-ipuclari',
      title: 'Next.js 15 App Router Performans İpuçları',
      excerpt:
        'Server Components, streaming ve caching ile sayfa yüklenme hızını nasıl artıracağınız.',
      date: '2024-11-25',
    },
    {
      slug: 'react-ve-typescript-ile-giris',
      title: 'React ve TypeScript ile Modern Frontend Geliştirme',
      excerpt: 'Tip güvenli ve sürdürülebilir arayüzler oluşturmanın temel prensipleri.',
      date: '2024-11-15',
    },
  ];

  return (
    <section className="min-h-screen bg-surface-container-lowest text-on-surface py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-12">Blog</h1>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl bg-surface-container border border-outline-variant/30 p-6 hover:border-primary/40 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-2">
                <a
                  href={`/blog/${post.slug}`}
                  className="text-on-surface hover:text-primary transition-colors"
                >
                  {post.title}
                </a>
              </h3>
              <p className="text-on-surface-variant mb-4">{post.excerpt}</p>
              <span className="text-xs text-outline-variant">{post.date}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}