'use client';

import { Star, ExternalLink } from 'lucide-react';
import { STUDIO_INFO } from '@/lib/studio-data';
import { useLanguage } from '@/components/LanguageProvider';

export default function RatingStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Google Rating and Studio Listing"
      className="bg-[#181A20] border-b border-[#D4B475]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center gap-1.5">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F0E6] tabular-nums">
              {STUDIO_INFO.rating}
            </span>
            <Star
              className="w-5 h-5 text-[#D4B475] fill-[#D4B475]"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-2 text-sm text-[#C9C4BA]">
            <span>{t.rating.reviews}</span>
            <span className="hidden sm:inline text-[#F97316]" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline">{t.rating.hours}</span>
          </div>
        </div>

        <a
          href={STUDIO_INFO.listingHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full border border-[#D4B475]/40 hover:border-[#F97316] bg-[#14161C] text-xs font-semibold text-[#F6F0E6] hover:text-[#D4B475] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
        >
          <span>{t.rating.listing}</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
