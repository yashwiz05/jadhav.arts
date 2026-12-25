'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import {
  EDITORIAL_COPY,
  GALLERY_ITEMS,
  PROCESS_STEPS,
  STUDIO_INFO,
  UI_COPY,
  type Lang,
} from '@/lib/studio-data';

interface VigaBuiltRevealProps {
  lang: Lang;
}

export default function VigaBuiltReveal({ lang }: VigaBuiltRevealProps) {
  const featureNameplate = GALLERY_ITEMS[1];
  const featurePlates = GALLERY_ITEMS[2];
  const featureRadium = GALLERY_ITEMS[3];

  return (
    <section
      id="built"
      className="relative bg-[#EFEFEB] py-20 text-[#0A0B0F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
              {STUDIO_INFO.city[lang]}
            </p>
            <h2 className="font-display text-[clamp(2.6rem,5.8vw,4.8rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#0A0B0F]">
              {EDITORIAL_COPY.diagonalTitle1[lang]}{' '}
              <span className="text-[#FF5A00]">
                {EDITORIAL_COPY.diagonalTitle2[lang]}
              </span>
            </h2>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-display text-xl font-bold uppercase tracking-tight text-[#0A0B0F]/85 sm:text-2xl">
              <span>{EDITORIAL_COPY.diagonalSub1[lang]}</span>
              <span aria-hidden="true" className="text-[#FF5A00]">
                /
              </span>
              <span>{EDITORIAL_COPY.diagonalSub2[lang]}</span>
            </div>

            <div className="mt-10 space-y-4 border-t border-black/15 pt-7">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start justify-between gap-4 border-b border-black/10 pb-3.5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-bold text-[#FF5A00] tabular-nums">
                      {step.step}
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-[#0A0B0F]">
                        {step.title[lang]}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0A0B0F]/70">
                        {step.detail[lang]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6 lg:pl-6">
            {featureNameplate.image && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="metallic-sheen overflow-hidden rounded-2xl border border-black/15 bg-[#0A0B0F] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={featureNameplate.image}
                    alt={featureNameplate.alt || featureNameplate.title[lang]}
                    fill
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-[#F6F0E6]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5A00]">
                    16 × 9 IN · LED HALO
                  </p>
                  <p className="mt-1 font-display text-sm font-bold">
                    {featureNameplate.title[lang]}
                  </p>
                </div>
              </motion.div>
            )}

            <div className="flex flex-col gap-5">
              {featurePlates.image && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="metallic-sheen overflow-hidden rounded-2xl border border-black/15 bg-[#0A0B0F] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={featurePlates.image}
                      alt={featurePlates.alt || featurePlates.title[lang]}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 text-[#F6F0E6]">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B475]">
                      MH 10 · IND READY
                    </p>
                    <p className="mt-1 font-display text-sm font-bold">
                      {featurePlates.title[lang]}
                    </p>
                  </div>
                </motion.div>
              )}

              {featureRadium.image && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="metallic-sheen overflow-hidden rounded-2xl border border-black/15 bg-[#0A0B0F] shadow-[0_20px_42px_-20px_rgba(0,0,0,0.42)]"
                >
                  <div className="flex items-center gap-3 p-3 text-[#F6F0E6]">
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={featureRadium.image}
                        alt={featureRadium.alt || featureRadium.title[lang]}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#FF5A00]">
                        PLOTTER CUT
                      </p>
                      <p className="truncate font-display text-xs font-bold">
                        {featureRadium.title[lang]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-black/15 pt-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {UI_COPY.hero.metrics.map((metric, idx) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div
                className={`font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-bold leading-none tracking-[-0.04em] tabular-nums ${
                  idx === 3 ? 'text-[#FF5A00]' : 'text-[#0A0B0F]'
                }`}
              >
                {idx === 3 ? `${STUDIO_INFO.rating}★` : metric.value}
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#0A0B0F]/70">
                {idx === 3 ? STUDIO_INFO.reviewLabel[lang] : metric.label[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
