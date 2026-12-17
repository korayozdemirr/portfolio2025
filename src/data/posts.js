export const posts = [
  {
    slug: "merhaba-dunya",
    title: "Merhaba Dünya! Portfolyo Sitemi Yeniledim",
    excerpt:
      "Next.js 15, React 19 ve Tailwind CSS ile hazırladığım yeni portfolyo sitem hakkında birkaç söz.",
    date: "2024-12-10",
    readTime: "5 dk",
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
  {
    slug: "nextjs-app-router-ipuclari",
    title: "Next.js 15 App Router Performans İpuçları",
    excerpt:
      "Server Components, streaming ve caching ile sayfa yüklenme hızını nasıl artıracağınız.",
    date: "2024-11-25",
    readTime: "7 dk",
    content: `
      <p>Next.js 15 ile birlikte App Router daha da kararlı hale geldi. Sunucu bileşenleri (Server Components), streaming ve caching gibi özelliklerle sayfa yüklenme hızını önemli ölçüde artırabilirsiniz.</p>
      <p>Burada dikkat etmeniz gereken bazı ipuçları var:</p>
      <ul>
        <li><strong>Server Components:</strong> Mümkün olduğunca veriyi sunucu tarafında çekin, istemciye daha az JavaScript gönderin.</li>
        <li><strong>Streaming:</strong> Loading ve Suspense ile içerik parça parça yüklensin.</li>
        <li><strong>Image Optimization:</strong> next/image ile görselleri otomatik olarak optimize edin.</li>
        <li><strong>Metadata:</strong> Her sayfa için kendi metadata'nızı tanımlayın.</li>
      </ul>
    `,
  },
  {
    slug: "react-ve-typescript-ile-giris",
    title: "React ve TypeScript ile Modern Frontend Geliştirme",
    excerpt: "Tip güvenli ve sürdürülebilir arayüzler oluşturmanın temel prensipleri.",
    date: "2024-11-15",
    readTime: "6 dk",
    content: `
      <p>React ve TypeScript'in birleşimi, tip güvenli ve sürdürülebilir arayüzler oluşturmanızı sağlar.</p>
      <p>TypeScript ile prop'larınızı tanımlamak, çalışma zamanı hatalarını erken yakalamak ve kodunuzun okunabilirliğini artırmak mümkündür.</p>
      <p>Örnek bir component:</p>
      <pre><code>interface ButtonProps {\n  label: string;\n  onClick: () => void;\n}\n\nconst Button: React.FC&lt;ButtonProps&gt; = ({ label, onClick }) =&gt; {\n  return &lt;button onClick={onClick}&gt;{label}&lt;/button&gt;;\n};</code></pre>
    `,
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
