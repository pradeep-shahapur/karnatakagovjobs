import type { Metadata } from 'next';
import { Inter, Fraunces, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter', weight: ['400', '500', '600', '700'] });
const fraunces = Fraunces({ subsets: ['latin'], display: 'swap', variable: '--font-fraunces', weight: ['400', '600', '700'] });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-ibm-plex-mono', weight: ['500'] });

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://karnatakagovjobs.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'KarnatakaGovJobs | Official Government Job Portal',
    template: '%s | KarnatakaGovJobs',
  },
  description: 'Trusted platform for Karnataka Government Jobs, Central Government Jobs, and Private Jobs. Find the latest verified recruitment notifications.',
  keywords: ['Karnataka Government Jobs', 'Govt Jobs in Karnataka', 'KPSC Jobs', 'KSP Jobs', 'Central Government Jobs', 'Private Jobs Karnataka', 'Latest Job Notifications'],
  authors: [{ name: 'KarnatakaGovJobs' }],
  openGraph: {
    title: 'KarnatakaGovJobs | Official Government Job Portal',
    description: 'Trusted platform for Karnataka Government Jobs, Central Government Jobs, and Private Jobs. Find the latest verified recruitment notifications.',
    url: baseUrl,
    siteName: 'KarnatakaGovJobs',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KarnatakaGovJobs | Official Government Job Portal',
    description: 'Trusted platform for Karnataka Government Jobs, Central Government Jobs, and Private Jobs.',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${ibmPlexMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "KarnatakaGovJobs",
              "url": baseUrl,
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": `${baseUrl}/search?q={search_term_string}`
                },
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </head>
      <body>
        <Header />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
