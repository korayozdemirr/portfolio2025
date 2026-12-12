export default function BlogPost({ params }) {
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

  const post = posts[params.slug];

  if (!post) {
    return (
      <section className="min-h-screen bg-surface-container-lowest text-on-surface py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold">Sayfa Bulunamadı</h1>
          <p className="mt-4 text-on-surface-variant">Aradığınız makale bulunamadı.</p>
          <a href="/blog" className="mt-8 inline-block text-primary hover:text-primary-container">
            Blog Sayfasına Dön
          </a>
        </div>
      </section>
    );
  }

  return (
    <article className="min-h-screen bg-surface-container-lowest text-on-surface py-20">
      <div className="max-w-2xl mx-auto px-6">
        <nav className="mb-8">
          <a href="/blog" className="text-primary text-sm hover:text-primary-container">
            ← Blog'a Dön
          </a>
        </nav>
        <h1 className="text-4xl font-bold mb-6">{post.title}</h1>
        <p className="text-on-surface-variant mb-8">{post.date}</p>
        <div
          className="max-w-none text-on-surface-variant leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
}