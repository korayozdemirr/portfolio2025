import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ClientWrapper from "./ClientWrapper";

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
      'React, Next.js, TypeScript ve Node.js ile modern web uygulamaları geliştiriyorum.',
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
    description: 'React, Next.js, TypeScript ve Node.js geliştiricisi.',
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
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} bg-surface-container-lowest text-on-surface antialiased font-body-md text-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen obsidian-grid-pattern relative flex flex-col justify-between`}
      >
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
