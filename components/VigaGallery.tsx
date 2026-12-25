'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import Tilt3DCard from '@/components/Tilt3DCard';
import {
  CanvasSpecimenVisual,
  LogoSpecimenVisual,
} from '@/components/StudioSpecimens';
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  UI_COPY,
  type GalleryFilter,
  type Lang,
  type ServiceId,
} from '@/lib/studio-data';

interface VigaGalleryProps {
  lang: Lang;
  onRequestSimilar: (serviceId: ServiceId, title: string) => void;
}

export default function VigaGallery({
  lang,
  onRequestSimilar,
}: VigaGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const currentItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null
        ? null
        : (idx - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className="relative border-t border-white/10 bg-[#07080B] py-20 text-[#F6F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A00]">
              {UI_COPY.gallerySection.kicker[lang]}
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.9vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F6F0E6]">
              {UI_COPY.gallerySection.heading[lang]}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C9C4BA]">
            {UI_COPY.gallerySection.subhead[lang]}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery work"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#FF5A00] text-[#0A0B0F] shadow-[0_0_24px_-6px_rgba(255,90,0,0.65)]'
                    : 'border border-white/12 bg-[#12141B] text-[#C9C4BA] hover:border-[#FF5A00]/60 hover:text-[#F6F0E6]'
                }`}
              >
                {filter.label[lang]}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 perspective-stage"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const filterObj = GALLERY_FILTERS.find(
                (f) => f.id === item.category
              );
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 26, rotateX: 8 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: (idx % 3) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Tilt3DCard
                    maxTilt={4.5}
                    glareColor="ember"
                    className="group flex h-full flex-col rounded-2xl p-4"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-none"
                      aria-label={`Inspect ${item.title[lang]}`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0D0F14]">
                        {item.visualType === 'logo-specimen' ? (
                          <LogoSpecimenVisual lang={lang} />
                        ) : item.visualType === 'canvas-specimen' ? (
                          <CanvasSpecimenVisual lang={lang} compact />
                        ) : (
                          item.image && (
                            <>
                              <Image
                                src={item.image}
                                alt={item.alt || item.title[lang]}
                                fill
                                referrerPolicy="no-referrer"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/82 via-transparent to-transparent"
                              />
                              <span className="absolute bottom-3 left-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF5A00]">
                                {filterObj ? filterObj.label[lang] : item.category}
                              </span>
                            </>
                          )
                        )}
                      </div>

                      <div className="mt-4 flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-lg font-bold leading-snug text-[#F6F0E6] transition-colors group-hover:text-[#FF5A00]">
                            {item.title[lang]}
                          </h3>
                          <ArrowUpRight
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#C9C4BA] tabular-nums">
                          <span>{item.dimensions}</span>
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                          <span>{item.finish[lang]}</span>
                        </div>
                        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4B475]/80">
                          {item.isConcept ? 'Concept Preview' : 'Studio Visual'}
                        </p>
                      </div>
                    </button>
                  </Tilt3DCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title[lang]}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0F]/92 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-[#FF5A00]/45 bg-[#12141B] shadow-2xl md:grid-cols-12"
            >
              <div className="relative aspect-[4/3] w-full bg-[#0A0B0F] md:col-span-7 md:aspect-auto md:min-h-[420px]">
                {currentItem.visualType === 'logo-specimen' ? (
                  <LogoSpecimenVisual lang={lang} />
                ) : currentItem.visualType === 'canvas-specimen' ? (
                  <CanvasSpecimenVisual lang={lang} />
                ) : (
                  currentItem.image && (
                    <Image
                      src={currentItem.image}
                      alt={currentItem.alt || currentItem.title[lang]}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="object-cover"
                    />
                  )
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-5">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF5A00]">
                      {GALLERY_FILTERS.find(
                        (f) => f.id === currentItem.category
                      )?.label[lang] ?? currentItem.category}
                      {' · '}
                      {currentItem.isConcept ? 'Concept Preview' : 'Studio Visual'}
                    </span>
                    <button
                      type="button"
                      onClick={closeLightbox}
                      aria-label="Close project details"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C9C4BA] hover:border-[#FF5A00] hover:text-[#F6F0E6]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-[#F6F0E6]">
                    {currentItem.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C9C4BA]">
                    {currentItem.description[lang]}
                  </p>
                  <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                    <div>
                      <dt className="font-mono uppercase tracking-[0.14em] text-[#D4B475]">
                        {UI_COPY.gallerySection.materialLabel[lang]}
                      </dt>
                      <dd className="mt-0.5 text-[#F6F0E6]">
                        {currentItem.material[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-[0.14em] text-[#D4B475]">
                        {UI_COPY.gallerySection.dimensionsLabel[lang]}
                      </dt>
                      <dd className="mt-0.5 text-[#F6F0E6] tabular-nums">
                        {currentItem.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono uppercase tracking-[0.14em] text-[#D4B475]">
                        {UI_COPY.gallerySection.finishLabel[lang]}
                      </dt>
                      <dd className="mt-0.5 text-[#F6F0E6]">
                        {currentItem.finish[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const sId = currentItem.serviceId;
                      const t = currentItem.title[lang];
                      closeLightbox();
                      onRequestSimilar(sId, t);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-4 py-2.5 text-sm font-bold text-[#0A0B0F] hover:brightness-110"
                  >
                    {UI_COPY.gallerySection.orderSimilar[lang]}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {filteredItems.length > 1 && (
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={showPrev}
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-white/15 text-xs font-semibold text-[#F6F0E6] hover:border-[#FF5A00]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        {UI_COPY.gallerySection.prevBtn[lang]}
                      </button>
                      <span className="px-2 font-mono text-[11px] text-[#C9C4BA] tabular-nums">
                        {lightboxIndex + 1} / {filteredItems.length}
                      </span>
                      <button
                        type="button"
                        onClick={showNext}
                        className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-white/15 text-xs font-semibold text-[#F6F0E6] hover:border-[#FF5A00]"
                      >
                        {UI_COPY.gallerySection.nextBtn[lang]}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
