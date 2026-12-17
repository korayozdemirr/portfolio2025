import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ClientWrapper from "./ClientWrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://www.korayozdemir.dev'),
  alternates: {
    canonical: '/',
  },
  title: {
    template: '%s | Koray Özdemir',
    default: 'Koray Özdemir — Full-Stack Developer Portfolio',
  },
  description:
    'Full-Stack Software Engineer specializing in building modern, high-performance web applications with React, Next.js, TypeScript, and Node.js.',
  keywords: [
    'full stack developer',
    'nextjs developer',
    'react developer',
    'typescript',
    'nodejs',
    'web development',
    'koray ozdemir',
    'korayozdemir',
  ],
  authors: [{ name: 'Koray Özdemir', url: 'https://www.korayozdemir.dev' }],
  openGraph: {
    title: 'Koray Özdemir — Full-Stack Developer Portfolio',
    description:
      'Full-Stack Software Engineer building modern, high-performance web applications with React, Next.js, TypeScript, and Node.js.',
    url: 'https://www.korayozdemir.dev',
    siteName: 'Koray Özdemir',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Koray Özdemir Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Koray Özdemir — Full-Stack Developer',
    description:
      'Full-Stack Software Engineer building modern web applications with React, Next.js, TypeScript, and Node.js.',
    images: ['/og-image.svg'],
  },
  verification: {
    google: 'QFMYZ8zieGNIeDmcbi7MIjx-j5r-iKCsxgyZge0ClbQ',
  },
  robots: 'index, follow',
};

export const viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.korayozdemir.dev/#person",
        name: "Koray Özdemir",
        alternateName: "Koray Ozdemir",
        url: "https://www.korayozdemir.dev",
        jobTitle: "Full-Stack Software Engineer",
        description:
          "Full-Stack Software Engineer specializing in building modern, high-performance web applications with React, Next.js, TypeScript, and Node.js.",
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Tailwind CSS",
          "MongoDB",
          "Firebase",
        ],
        sameAs: [
          "https://github.com/korayozdemirr",
          "https://linkedin.com/in/korayozdemir",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.korayozdemir.dev/#website",
        url: "https://www.korayozdemir.dev",
        name: "Koray Özdemir — Full-Stack Developer Portfolio",
        publisher: {
          "@id": "https://www.korayozdemir.dev/#person",
        },
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} bg-surface-container-lowest text-on-surface antialiased font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen obsidian-grid-pattern relative flex flex-col justify-between`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ClientWrapper>
          <div className="min-h-screen flex flex-col justify-between relative">
            {/* Ambient Atmospheric Vertex Lights */}
            <div className="pointer-events-none fixed -top-40 left-1/4 w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[140px] -z-10" />
            <div className="pointer-events-none fixed top-1/2 -right-40 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[120px] -z-10" />
            <Header />
            {children}
            <Footer />
          </div>
        </ClientWrapper>
      </body>
    </html>
  );
}
