import type { Metadata, Viewport } from 'next';
import {
  Outfit,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
} from 'next/font/google';
import { BUSINESS_CONFIG } from '@/lib/business-config';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

const siteUrl = BUSINESS_CONFIG.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Jadhav Arts — Custom Signage, Nameplates & Printing in Vita',
    template: '%s | Jadhav Arts',
  },
  description:
    'Custom 3D LED shop signboards, bungalow nameplates, radium vehicle stickers, banners, short-run printing, logos, calligraphy, and canvas frames in Vita, Maharashtra.',
  keywords: [
    'Jadhav Arts Vita',
    'LED signboards Vita',
    '3D shop signboards Maharashtra',
    'bungalow nameplates Vita',
    'radium stickers bike car Vita',
    'banner poster printing Vita',
    'logo design calligraphy Vita',
    'canvas photo frames Vita',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: BUSINESS_CONFIG.brandName,
    title: 'Jadhav Arts — Custom Signage & Printing Studio, Vita',
    description:
      'Custom 3D LED signboards, house nameplates, bike & car radium stickers, printing, branding, and canvas photo frames crafted in Vita, Maharashtra.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jadhav Arts — Custom Signage & Printing Studio, Vita',
    description:
      '3D shop signboards, nameplates, vehicle stickers, short-run printing, logos, and canvas photo frames in Vita, Maharashtra.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0B0F',
  width: 'device-width',
  initialScale: 1,
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS_CONFIG.brandName,
  alternateName: BUSINESS_CONFIG.brandHi,
  description:
    'Custom signage, 3D LED shop boards, house nameplates, radium vehicle stickers, banners, short-run printing, logos, calligraphy, and stretched canvas photo frames.',
  url: siteUrl,
  telephone: BUSINESS_CONFIG.phoneDisplay,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS_CONFIG.addressParts.streetAddress,
    addressLocality: BUSINESS_CONFIG.addressParts.addressLocality,
    addressRegion: BUSINESS_CONFIG.addressParts.addressRegion,
    postalCode: BUSINESS_CONFIG.addressParts.postalCode,
    addressCountry: BUSINESS_CONFIG.addressParts.addressCountry,
  },
  openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpec.map((spec) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: spec.dayOfWeek,
    opens: spec.opens,
    closes: spec.closes,
  })),
  areaServed: {
    '@type': 'City',
    name: 'Vita',
  },
  hasMap: BUSINESS_CONFIG.mapsHref,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${notoDevanagari.variable} scroll-smooth`}
    >
      <body className="bg-[#0A0B0F] text-[#C9C4BA] font-sans antialiased selection:bg-[#FF5A00]/30 selection:text-[#F6F0E6] overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
