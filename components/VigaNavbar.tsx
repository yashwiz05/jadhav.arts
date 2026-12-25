'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { getBrandLabel, UI_COPY, type Lang } from '@/lib/studio-data';

interface VigaNavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onJumpToScene?: (sceneIdx: number) => void;
}

const LANG_OPTIONS: { code: Lang; label: string; aria: string }[] = [
  { code: 'en', label: 'EN', aria: 'English' },
  { code: 'hi', label: 'हिंदी', aria: 'Hindi' },
  { code: 'mr', label: 'मराठी', aria: 'Marathi' },
];

export default function VigaNavbar({
  lang,
  onLangChange,
}: VigaNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: UI_COPY.nav.services[lang], href: '/#services' },
    {
      label: lang === 'en' ? 'Our Work' : lang === 'hi' ? 'हमारा काम' : 'आमचे काम',
      href: '/#gallery',
    },
    {
      label: lang === 'en' ? '3D Studio' : lang === 'hi' ? '3D स्टूडियो' : '3D स्टुडिओ',
      href: '/studio',
    },
    {
      label: lang === 'en' ? 'About' : lang === 'hi' ? 'परिचय' : 'परिचय',
      href: '/#about',
    },
    { label: UI_COPY.nav.contact[lang], href: '/#contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-[65] px-4 pt-3 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className={`inline-flex h-11 items-center gap-2 rounded-full px-4 font-display text-sm font-extrabold tracking-tight whitespace-nowrap shrink-0 transition-all duration-200 ${
            scrolled
              ? 'border border-black/10 bg-[#EFEFEB]/95 text-[#0A0B0F] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl'
              : 'bg-[#EFEFEB]/90 text-[#0A0B0F] shadow-sm backdrop-blur-md'
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-sm bg-[#FF5A00]"
          />
          {getBrandLabel(lang)}
        </Link>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-black/10 bg-[#EFEFEB]/92 p-1.5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0A0B0F]/80 transition-colors hover:bg-[#0A0B0F] hover:text-[#F6F0E6] whitespace-nowrap shrink-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Quote CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex h-10 items-center rounded-full border border-black/12 bg-[#EFEFEB]/92 p-0.5 shadow-[0_8px_24px_-14px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLangChange(opt.code)}
                aria-pressed={lang === opt.code}
                aria-label={opt.aria}
                className={`rounded-full px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap sm:px-2.5 ${
                  lang === opt.code
                    ? 'bg-[#0A0B0F] text-[#F6F0E6]'
                    : 'text-[#0A0B0F]/70 hover:text-[#0A0B0F]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <Link
            href="/#contact"
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0A0B0F] pl-4 pr-1.5 text-xs font-bold text-[#F6F0E6] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-[1.02] whitespace-nowrap shrink-0"
          >
            {UI_COPY.nav.cta[lang]}
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5A00] text-[#0A0B0F]">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-[#EFEFEB]/95 text-[#0A0B0F] shadow-sm backdrop-blur-xl lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-[1360px] rounded-2xl border border-white/10 bg-[#0A0B0F]/96 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/10 text-base font-semibold text-[#F6F0E6] hover:text-[#FF5A00]"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-[#FF5A00]" aria-hidden="true" />
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-5 py-3 text-sm font-bold text-[#0A0B0F]"
            >
              {UI_COPY.nav.cta[lang]}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
