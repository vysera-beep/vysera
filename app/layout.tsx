import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import AnalyticsProvider from './components/AnalyticsProvider'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vysera.co'),
  title: 'VYSERA — Curated. Limited. Collectible.',
  description:
    'A curated collection of rare, limited fitted caps. Not a store — a collection. Join the waitlist for early access.',
  keywords: ['fitted caps', 'limited edition', 'collectible caps', 'vysera', 'streetwear', 'premium caps'],
  openGraph: {
    title: 'VYSERA — Curated. Limited. Collectible.',
    description: 'A curated collection of rare, limited fitted caps. Join the waitlist.',
    url: 'https://vysera.co',
    siteName: 'VYSERA',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'VYSERA — Curated. Limited. Collectible.',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VYSERA — Curated. Limited. Collectible.',
    description: 'A curated collection of rare, limited fitted caps. Join the waitlist.',
    images: ['/images/og-image.png'],
  },
  icons: {
    icon: '/images/small-logo.png',
    apple: '/images/small-logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans-brand bg-brand text-brand antialiased">
        <AnalyticsProvider />
        {children}
      </body>
    </html>
  )
}
