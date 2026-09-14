import 'css/tailwind.css';
import 'pliny/search/algolia.css';
import 'remark-github-blockquote-alert/alert.css';

import { JetBrains_Mono, Libre_Baskerville } from 'next/font/google';
// import { Analytics, AnalyticsConfig } from 'pliny/analytics';
import { CSPostHogProvider } from './providers';
import { SearchProvider, SearchConfig } from 'pliny/search';
import Header from '@/components/Header';
import SectionContainer from '@/components/SectionContainer';
import Footer from '@/components/Footer';
import siteMetadata from '@/data/siteMetadata';
import { ThemeProviders } from './theme-providers';
import { Metadata } from 'next';
import { MusicPlayerProvider } from '@/components/MusicPlayerContext';
import { Analytics } from "@vercel/analytics/react"
import { cn } from "@/components/lib/utils";

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-libre-baskerville',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || '';

  return (
    <html
      lang={siteMetadata.language}
      className={cn("scroll-smooth", jetbrainsMono.variable, libreBaskerville.variable, "font-mono")}
      suppressHydrationWarning
    >
      <link
        rel="apple-touch-icon"
        sizes="76x76"
        href={`${basePath}/static/favicons/apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${basePath}/static/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${basePath}/static/favicons/favicon-16x16.png`}
      />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
      <link
        rel="mask-icon"
        href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
        color="#2b59d1"
      />
      <meta name="msapplication-TileColor" content="#f6f3f1" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f6f3f1" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1a1918" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      <body className="bg-parchment pl-[calc(100vw-100%)] text-off-black antialiased dark:bg-[#1a1918] dark:text-[#e8e4e2]">
        <ThemeProviders>
          <CSPostHogProvider>
          <MusicPlayerProvider>
            <SectionContainer>
              <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
                <Header />
                <main className="mb-auto">{children}</main>
              </SearchProvider>
              <Footer />
              <Analytics />
            </SectionContainer>
          </MusicPlayerProvider>
          </CSPostHogProvider>
        </ThemeProviders>
      </body>
    </html>
  );
}
