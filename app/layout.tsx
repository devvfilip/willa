import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import SectionReveal from '@/components/section-reveal'
import './globals.css'

const display = Cormorant_Garamond({ subsets: ['latin', 'latin-ext'], variable: '--font-display', weight: ['400', '500', '600', '700'] })
const body = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-body', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://willapodpilskiem.pl'),
  title: 'Willa pod Pilskiem | Korbielów',
  description: 'Rodzinny pensjonat w Korbielowie u podnóża Pilska. Wygodne pokoje, domowa atmosfera i górski wypoczynek od 1990 roku.',
  applicationName: 'Willa pod Pilskiem',
  authors: [{ name: 'Willa pod Pilskiem' }],
  creator: 'Willa pod Pilskiem',
  publisher: 'Willa pod Pilskiem',
  category: 'travel',
  keywords: ['noclegi Korbielów', 'pensjonat Korbielów', 'pokoje Korbielów', 'Pilsko', 'noclegi Beskid Żywiecki'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: {
    icon: [{ url: '/images/favicon-48.png', sizes: '48x48', type: 'image/png' }, { url: '/images/icon-512.png', sizes: '512x512', type: 'image/png' }],
    shortcut: '/images/favicon-48.png',
    apple: '/images/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: 'https://willapodpilskiem.pl',
    siteName: 'Willa pod Pilskiem',
    title: 'Willa pod Pilskiem | Korbielów',
    description: 'Rodzinny pensjonat w Korbielowie u podnóża Pilska. Wygodne pokoje, domowa atmosfera i górski wypoczynek od 1990 roku.',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Willa pod Pilskiem' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Willa pod Pilskiem | Korbielów',
    description: 'Rodzinny pensjonat w Korbielowie u podnóża Pilska.',
    images: ['/images/og-image.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    '@id': 'https://willapodpilskiem.pl/#lodging',
    name: 'Willa pod Pilskiem',
    description: metadata.description,
    url: 'https://willapodpilskiem.pl',
    image: 'https://willapodpilskiem.pl/images/zdjecia-domu/zdjecie-domu-glowne.jpg',
    telephone: '+48 33 863 65 52',
    email: 'malinowscy.noclegi@wp.pl',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ul. Beskidzka 114',
      postalCode: '34-335',
      addressLocality: 'Korbielów',
      addressCountry: 'PL',
    },
    checkinTime: '13:00',
    checkoutTime: '10:00',
    hasMap: 'https://goo.gl/maps/fShkhxGhAao',
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Bezpłatne Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Bezpłatny parking', value: true },
    ],
  }

  return (
    <html lang="pl" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <SectionReveal />
        {children}
      </body>
    </html>
  )
}
