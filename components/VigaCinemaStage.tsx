'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Power } from 'lucide-react';
import {
  BUILD_STAGES,
  UI_COPY,
  type Lang,
  type ServiceId,
} from '@/lib/studio-data';

interface VigaCinemaStageProps {
  lang: Lang;
  onRequestSimilar: (serviceId: ServiceId, title: string) => void;
}

export default function VigaCinemaStage({
  lang,
  onRequestSimilar,
}: VigaCinemaStageProps) {
  const [ledPreviewOn, setLedPreviewOn] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  const activeStage = BUILD_STAGES[activeIdx];

  const handlePrev = () =>
    setActiveIdx((i) => (i - 1 + BUILD_STAGES.length) % BUILD_STAGES.length);
  const handleNext = () =>
    setActiveIdx((i) => (i + 1) % BUILD_STAGES.length);

  return (
    <section
      id="showcase"
      className="relative w-full border-t border-white/10 bg-[#07080B] py-20 text-[#F6F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF5A00]">
              {UI_COPY.processSection.kicker[lang]}
            </span>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F6F0E6]">
              {activeStage.title[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLedPreviewOn((v) => !v)}
              aria-pressed={ledPreviewOn}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all whitespace-nowrap ${
                ledPreviewOn
                  ? 'border-[#FF5A00] bg-[#FF5A00] text-[#0A0B0F] shadow-[0_0_24px_-4px_rgba(255,90,0,0.75)]'
                  : 'border-white/25 bg-[#12141B] text-[#F6F0E6]'
              }`}
            >
              <Power className="h-3.5 w-3.5" aria-hidden="true" />
              {ledPreviewOn
                ? UI_COPY.hero.ledPowerOn[lang]
                : UI_COPY.hero.ledPowerOff[lang]}
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous showcase item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#12141B] text-[#F6F0E6] transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next showcase item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#12141B] text-[#F6F0E6] transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Standalone Interactive Frame */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#0E1016] lg:col-span-8 lg:aspect-auto lg:min-h-[440px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeStage.image}
                  alt={activeStage.alt}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority={activeIdx === 0}
                  style={{
                    filter: ledPreviewOn
                      ? activeStage.visualFilter
                      : 'brightness(0.4) saturate(0.35) contrast(1.04)',
                    transition: 'filter 420ms ease',
                  }}
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: ledPreviewOn ? 0.24 : 0,
                background:
                  'radial-gradient(52% 48% at 50% 45%, rgba(255,90,0,0.55), transparent 72%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/80 via-transparent to-transparent"
            />
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#101218] p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeStage.counter}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="font-display text-5xl font-extralight tracking-[-0.04em] text-[#F6F0E6] tabular-nums"
                  >
                    {activeStage.counter}
                  </motion.span>
                </AnimatePresence>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A00] tabular-nums">
                  / 0{BUILD_STAGES.length}
                </span>
              </div>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4B475]">
                {activeStage.specLine[lang]}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#F6F0E6]">
                {activeStage.title[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C9C4BA]">
                {activeStage.description[lang]}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestSimilar(activeStage.serviceId, activeStage.title[lang])
              }
              className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0A0B0F] shadow-[0_0_24px_-6px_rgba(255,90,0,0.7)] transition-all hover:brightness-110 whitespace-nowrap"
            >
              {UI_COPY.gallerySection.orderSimilar[lang]}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clickable Stage Selector Row */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {BUILD_STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left transition-all ${
                  isActive
                    ? 'border-[#FF5A00] bg-[#FF5A00] text-[#0A0B0F]'
                    : 'border-white/12 bg-[#101218] text-[#C9C4BA] hover:border-[#FF5A00]/60 hover:text-[#F6F0E6]'
                }`}
              >
                <span className="truncate text-xs font-bold">
                  {stage.label[lang]}
                </span>
                <span className="font-mono text-[11px] font-bold tabular-nums opacity-85">
                  {stage.code}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
