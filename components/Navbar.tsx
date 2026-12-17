'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppHref } from '@/lib/studio-data';
import { useLanguage, LanguageSwitcher } from '@/components/LanguageProvider';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.nameplates, href: '#nameplates' },
    { label: t.nav.numberPlates, href: '#number-plates' },
    { label: t.nav.stickers, href: '#stickers' },
    { label: t.nav.work, href: '#work' },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (drawerOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#181A20] text-[#F6F0E6] border-b border-[#D4B475]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F6F0E6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B475]"
          >
            {t.brandName}
          </a>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#C9C4BA]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#D4B475] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B475]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-xs font-semibold tracking-wide shadow-[0_6px_20px_-4px_rgba(249,115,22,0.45)] ring-1 ring-[#D4B475]/40 hover:ring-[#D4B475] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
            >
              {t.nav.contactCta}
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={drawerOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4B475]/35 bg-[#14161C] text-[#F6F0E6] hover:border-[#F97316] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#050608]/80 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-full max-w-xs bg-[#14161C] text-[#F6F0E6] border-l border-[#D4B475]/30 p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#D4B475]/20">
                <span className="font-display text-lg font-semibold tracking-tight text-[#F6F0E6]">
                  {t.brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t.nav.closeMenu}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#D4B475]/35 bg-[#181A20] text-[#F6F0E6] hover:border-[#F97316] transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 pb-4 border-b border-[#D4B475]/15">
                <p className="text-xs font-medium text-[#D4B475] mb-2">
                  {t.nav.languageLabel}
                </p>
                <LanguageSwitcher variant="dark" />
              </div>

              <nav className="mt-4 flex flex-col gap-1">
                <a
                  href="#home"
                  onClick={() => setDrawerOpen(false)}
                  className="py-3 px-2 text-lg font-medium text-[#F6F0E6] hover:text-[#D4B475] transition-colors border-b border-[#D4B475]/15"
                >
                  {t.nav.home}
                </a>
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="py-3 px-2 text-lg font-medium text-[#F6F0E6] hover:text-[#D4B475] transition-colors border-b border-[#D4B475]/15"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#D4B475]/20 flex flex-col gap-3">
              <p className="text-xs text-[#C9C4BA] leading-relaxed">
                {t.contact.addressCompact}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full border border-[#D4B475]/40 bg-[#181A20] text-[#F6F0E6] text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
                  <span>{t.nav.call}</span>
                </a>
                <a
                  href={buildWhatsAppHref(t.contact.whatsappGeneralMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#F97316] text-[#0A0B0F] text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.nav.whatsapp}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
