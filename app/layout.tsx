import 'css/tailwind.css';
import 'pliny/search/algolia.css';
import 'remark-github-blockquote-alert/alert.css';

import { JetBrains_Mono, Libre_Baskerville } from 'next/font/google';
import { CSPostHogProvider } from './providers';
import SearchProvider from '@/components/SearchProvider';
import Header from '@/components/Header';
import SectionContainer from '@/components/SectionContainer';
import Footer from '@/components/Footer';
import siteMetadata from '@/data/siteMetadata';
import { ThemeProviders } from './theme-providers';
import type { Metadata, Viewport } from 'next';
import { MusicPlayerProvider } from '@/components/MusicPlayerContext';
import { Analytics } from '@vercel/analytics/react';
import { cn } from '@/components/lib/utils';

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

const basePath = process.env.BASE_PATH || '';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3f1' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1918' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  icons: {
    icon: [
      { url: `${basePath}/static/favicons/favicon-32x32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${basePath}/static/favicons/favicon-16x16.png`, sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: `${basePath}/static/favicons/apple-touch-icon.png`, sizes: '76x76' }],
    other: [
      {
        rel: 'mask-icon',
        url: `${basePath}/static/favicons/safari-pinned-tab.svg`,
        color: '#2b59d1',
      },
    ],
  },
  manifest: `${basePath}/static/favicons/site.webmanifest`,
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
  const enableVercelAnalytics = Boolean(
    process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.VERCEL
  );
  const searchDocumentsPath =
    siteMetadata.search?.provider === 'kbar' &&
    typeof siteMetadata.search.kbarConfig?.searchDocumentsPath === 'string'
      ? siteMetadata.search.kbarConfig.searchDocumentsPath
      : undefined;

  return (
    <html
      lang={siteMetadata.language}
      className={cn('scroll-smooth', jetbrainsMono.variable, libreBaskerville.variable, 'font-mono')}
      suppressHydrationWarning
    >
      <body className="overflow-x-clip bg-background text-off-black antialiased">
        <ThemeProviders>
          <CSPostHogProvider>
            <MusicPlayerProvider>
              <SectionContainer>
                <SearchProvider searchDocumentsPath={searchDocumentsPath}>
                  <Header />
                  <main className="mb-auto">{children}</main>
                </SearchProvider>
                <Footer />
                {enableVercelAnalytics && <Analytics />}
              </SectionContainer>
            </MusicPlayerProvider>
          </CSPostHogProvider>
        </ThemeProviders>
      </body>
    </html>
  );
}
