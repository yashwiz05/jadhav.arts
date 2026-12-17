import type { Metadata } from 'next';
import {
  Outfit,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
} from 'next/font/google';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Jadhav Arts — Custom Nameplates, Number Plates & Printing Studio in Vita',
  description:
    'Custom nameplates, vehicle number plates, radium stickers, posters, and advertising banners printed in Vita, Maharashtra.',
  openGraph: {
    title: 'Jadhav Arts — Custom Nameplates, Number Plates & Printing Studio in Vita',
    description:
      'Custom nameplates, vehicle number plates, radium stickers, posters, and advertising banners printed in Vita, Maharashtra.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jadhav Arts — Custom Nameplates, Number Plates & Printing Studio in Vita',
    description:
      'Custom nameplates, vehicle number plates, radium stickers, posters, and advertising banners printed in Vita, Maharashtra.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${notoDevanagari.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#0A0B0F] text-[#C9C4BA] font-sans antialiased selection:bg-[#F97316] selection:text-[#0A0B0F]"
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
