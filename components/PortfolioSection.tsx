'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Maximize2, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, buildWhatsAppHref } from '@/lib/studio-data';
import { useLanguage } from '@/components/LanguageProvider';
import Tilt3DCard from '@/components/Tilt3DCard';

const FILTER_KEYS = ['all', 'nameplates', 'number-plates', 'stickers', 'banners'] as const;

export default function PortfolioSection() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTER_KEYS)[number]>('all');
  const [selectedId, setSelectedId] = useState<
    (typeof PORTFOLIO_ITEMS)[number]['id'] | null
  >(null);

  const visibleItems =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const selectedBase = selectedId
    ? PORTFOLIO_ITEMS.find((item) => item.id === selectedId) ?? null
    : null;
  const selectedCopy = selectedBase
    ? t.portfolio.items[selectedBase.id as keyof typeof t.portfolio.items]
    : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    if (selectedId) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedId]);

  return (
    <section
      id="work"
      className="bg-[#0A0B0F] studio-stage-glow text-[#F6F0E6] py-12 sm:py-16 lg:py-20 border-y border-[#D4B475]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
              {t.portfolio.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
              {t.portfolio.headline}
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 bg-[#14161C] p-1 rounded-xl border border-[#D4B475]/30 w-fit"
            role="group"
            aria-label={t.portfolio.kicker}
          >
            {FILTER_KEYS.map((key) => {
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4B475] text-[#0A0B0F] font-semibold'
                      : 'text-[#C9C4BA] hover:text-[#F6F0E6]'
                  }`}
                >
                  {t.portfolio.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {visibleItems.map((item) => {
            const copy =
              t.portfolio.items[item.id as keyof typeof t.portfolio.items];
            return (
              <Tilt3DCard key={item.id} intensity={6} className="rounded-2xl">
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="w-full group text-left bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] hover:shadow-[0_18px_40px_-12px_rgba(249,115,22,0.28)] rounded-2xl p-2.5 plinth-3d flex flex-col gap-3 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <div className="relative w-full h-52 sm:h-64 rounded-xl overflow-hidden bg-[#050608]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0A0B0F]/90 border border-[#D4B475]/50 text-[#D4B475] group-hover:bg-[#F97316] group-hover:text-[#0A0B0F] group-hover:border-[#F97316] transition-colors">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="px-2 pb-1.5 flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-[#D4B475] font-medium">
                      <span>{copy.categoryLabel}</span>
                      <span className="text-[#F97316]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#C9C4BA]">
                        {copy.dimensions}
                      </span>
                    </div>
                    <h3 className="font-sans text-base sm:text-lg font-semibold text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors">
                      {copy.title}
                    </h3>
                  </div>
                </button>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>

      {/* Portfolio Spec Lightbox Modal */}
      {selectedBase && selectedCopy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCopy.title}
        >
          <div
            className="fixed inset-0 bg-[#050608]/85 backdrop-blur-xs"
            onClick={() => setSelectedId(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-2xl bg-[#14161C] text-[#F6F0E6] border border-[#D4B475]/40 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4B475]/20">
              <div className="flex items-center gap-2 text-xs text-[#D4B475]">
                <span>{selectedCopy.categoryLabel}</span>
                <span className="text-[#F97316]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#C9C4BA]">
                  {selectedCopy.dimensions}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label={t.portfolio.closePreview}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4B475]/35 text-[#F6F0E6] hover:border-[#F97316] transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full h-64 sm:h-80 bg-[#050608]">
              <Image
                src={selectedBase.image}
                alt={selectedBase.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F6F0E6]">
                  {selectedCopy.title}
                </h3>
                <p className="text-sm text-[#C9C4BA] mt-2 leading-relaxed">
                  {selectedCopy.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#D4B475]/20">
                <div>
                  <span className="text-xs text-[#D4B475] block">
                    {t.portfolio.materialLabel}
                  </span>
                  <span className="text-sm font-medium text-[#F6F0E6]">
                    {selectedCopy.material}
                  </span>
                </div>
                <a
                  href={buildWhatsAppHref(
                    t.portfolio.whatsappTemplate(selectedCopy.title)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all whitespace-nowrap shrink-0"
                >
                  <span>{t.portfolio.orderSimilar}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
