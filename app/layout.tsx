import type { Metadata, Viewport } from 'next';
import '@fontsource/quicksand/400.css';
import '@fontsource/quicksand/500.css';
import '@fontsource/quicksand/600.css';
import '@fontsource/quicksand/700.css';
import '@fontsource/barlow-condensed/300.css';
import '@fontsource/barlow-condensed/400.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import './globals.css';
import { site, siteRoot } from '@/lib/site';
import { Reveal } from '@/components/Reveal';
import { EnvBadge } from '@/components/EnvBadge';
import { indexable } from '@/lib/release';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  metadataBase: new URL(siteRoot + '/'),
  title: {
    default: 'Martini Design Studio — Interior design, Zduńska Wola',
    template: '%s — Martini Design Studio',
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_GB',
    images: [{ url: `/og-image.jpg`, width: 1200, height: 630, alt: 'Open-plan oak kitchen designed by Martini Design Studio' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  manifest: `${base}/site.webmanifest`,
  icons: {
    icon: [{ url: `${base}/favicon.svg`, type: 'image/svg+xml' }, { url: `${base}/favicon-32.png`, sizes: '32x32', type: 'image/png' }],
    apple: `${base}/apple-touch-icon.png`,
  },
};

export const viewport: Viewport = {
  themeColor: '#D8D3CC',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Enables reveal-on-scroll only when JS runs, so content is never hidden without it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <Reveal />
        <EnvBadge />
      </body>
    </html>
  );
}
