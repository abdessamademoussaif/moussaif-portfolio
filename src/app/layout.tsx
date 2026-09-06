import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/layouts';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const siteDescription =
  'Abdessamade Moussaif is a backend developer based in Morocco building scalable APIs, secure authentication and well-designed databases with Node.js and Spring Boot.';

export const metadata: Metadata = {
  title: 'Abdessamade Moussaif | Backend Developer',
  description: siteDescription,
  openGraph: {
    title: 'Abdessamade Moussaif | Backend Developer',
    description: siteDescription,
    url: 'https://moussaif.online/',
    siteName: 'Moussaif',
    images: [
      {
        url: 'https://moussaif.online/images/about.png',
        width: 1200,
        height: 630,
        alt: 'Abdessamade Moussaif portfolio preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdessamade Moussaif | Backend Developer',
    description: siteDescription,
    images: ['https://moussaif.online/images/about.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f7' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0e0e' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} bg-background`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Abdessamade Moussaif',
              url: 'https://moussaif.online/',
              image: 'https://moussaif.online/images/about.png',
              jobTitle: 'Backend Developer',
              sameAs: [
                'https://github.com/abdessamademoussaif',
                'https://www.linkedin.com/in/abdessamade-moussaif-859079350',
                'https://instagram.com/abdessamade.moussaif',
              ],
              description: siteDescription,
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
