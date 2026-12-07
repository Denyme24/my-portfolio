import type { Metadata, Viewport } from 'next';
import { Caveat, Geist, Geist_Mono, Shantell_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';

import { CommandPalette } from '@/components/command-palette';
import { DoodleLayer } from '@/components/doodle';
import PersonSchema from '@/components/json-ld';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { profile } from '@/content/profile';
import { site } from '@/lib/site';

import './globals.css';

const sans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});
// Code and pull-request numbers only, so it does not need to race the headline.
const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
});
// Marker lettering for headings, and a quick pen script for notes.
const hand = Shantell_Sans({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
});
const script = Caveat({
  subsets: ['latin'],
  weight: '600',
  variable: '--font-script',
  display: 'swap',
  // Only used for short notes, so it can arrive after the headline.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: '%s - Naman',
  },
  description: site.description,
  authors: [{ name: profile.fullName, url: site.url }],
  creator: profile.fullName,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#0F0F12',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${hand.variable} ${script.variable}`}
    >
      <body className="relative">
        {/* Marks the page as scripted before paint, so the plain fallback
            borders never flash ahead of the hand-drawn ones. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <a
          href="#main"
          className="focus:wobble sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-sun focus:px-4 focus:py-2 focus:font-hand focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <CommandPalette />
        <DoodleLayer />
        <PersonSchema />
        {/* The analytics script only exists on Vercel deployments. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
