'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppHref } from '@/lib/studio-data';
import { useLanguage, LanguageSwitcher } from '@/components/LanguageProvider';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <>
      {/* SECTION 11 — DARK FOOTER */}
      <footer className="bg-[#181A20] text-[#F6F0E6] border-t border-[#D4B475]/25 pt-10 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-display text-lg font-semibold tracking-tight text-[#F6F0E6]">
              {t.brandName}
            </span>
            <p className="text-sm text-[#C9C4BA] max-w-md">
              {t.contact.addressCompact}
            </p>
            <span className="text-xs text-[#9A958C]">{t.footer.copyright}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#C9C4BA]">
              <a href="#services" className="hover:text-[#D4B475] transition-colors">
                {t.nav.services}
              </a>
              <a href="#nameplates" className="hover:text-[#D4B475] transition-colors">
                {t.nav.nameplates}
              </a>
              <a href="#number-plates" className="hover:text-[#D4B475] transition-colors">
                {t.nav.numberPlates}
              </a>
              <a href="#stickers" className="hover:text-[#D4B475] transition-colors">
                {t.nav.stickers}
              </a>
              <a href="#work" className="hover:text-[#D4B475] transition-colors">
                {t.nav.work}
              </a>
              <a href="#contact" className="hover:text-[#D4B475] transition-colors">
                {t.nav.contact}
              </a>
            </div>
            <LanguageSwitcher variant="dark" />
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar (<=15% sticky cap together with top header) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#181A20] border-t border-[#D4B475]/30 px-4 py-2 grid grid-cols-2 gap-2.5">
        <a
          href={STUDIO_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#14161C] border border-[#D4B475]/40 text-[#F6F0E6] text-sm font-semibold"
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
    </>
  );
}
