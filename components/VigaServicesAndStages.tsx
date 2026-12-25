'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Tilt3DCard from '@/components/Tilt3DCard';
import {
  CanvasSpecimenVisual,
  LogoSpecimenVisual,
} from '@/components/StudioSpecimens';
import {
  CORE_TRIO_IDS,
  EDITORIAL_COPY,
  SERVICE_OFFERINGS,
  UI_COPY,
  type Lang,
  type ServiceId,
} from '@/lib/studio-data';

interface VigaServicesAndStagesProps {
  lang: Lang;
  onRequestQuote: (serviceId: ServiceId) => void;
}

export default function VigaServicesAndStages({
  lang,
  onRequestQuote,
}: VigaServicesAndStagesProps) {
  const coreTrio = CORE_TRIO_IDS.map(
    (id) => SERVICE_OFFERINGS.find((s) => s.id === id)!
  );

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#0A0B0F] py-20 text-[#F6F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Standalone Core 3-Pillar Highlight Row */}
        <div className="mb-16">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
            {EDITORIAL_COPY.pillarsTitle[lang]}
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {coreTrio.map((service, idx) => {
              const isLight = idx === 0;
              const isOrange = idx === 2;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col justify-between overflow-hidden rounded-3xl border p-6 ${
                    isOrange
                      ? 'border-[#FF7A2F] bg-[#FF5A00] text-[#0A0B0F]'
                      : isLight
                        ? 'border-black/15 bg-[#EFEFEB] text-[#0A0B0F]'
                        : 'border-white/15 bg-[#12151E] text-[#F6F0E6]'
                  }`}
                >
                  <div>
                    {service.image && (
                      <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0A0B0F]">
                        <Image
                          src={service.image}
                          alt={service.alt || service.title[lang]}
                          fill
                          referrerPolicy="no-referrer"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] opacity-75 tabular-nums">
                      {service.index}. {service.categoryLocalized[lang]}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em]">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-85">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(service.id)}
                      className={`inline-flex min-h-[42px] w-fit items-center gap-2 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-transform hover:scale-[1.02] whitespace-nowrap ${
                        isOrange || isLight
                          ? 'bg-[#0A0B0F] text-[#F6F0E6]'
                          : 'bg-[#FF5A00] text-[#0A0B0F]'
                      }`}
                    >
                      {UI_COPY.servicesSection.requestBtn[lang]}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <Link
                      href={`/services/${service.id}`}
                      className="text-xs font-bold underline underline-offset-4 opacity-85 hover:opacity-100 whitespace-nowrap"
                    >
                      Explore Service
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Full 6-Service Bento Grid */}
        <div className="border-t border-white/10 pt-16">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A00]">
                {UI_COPY.servicesSection.kicker[lang]}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F6F0E6]">
                {UI_COPY.servicesSection.heading[lang]}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#C9C4BA]">
              {UI_COPY.servicesSection.subhead[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {SERVICE_OFFERINGS.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={service.spanClass}
              >
                <Tilt3DCard
                  maxTilt={service.id === 'canvas-frames' ? 2.5 : 5}
                  glareColor={service.id === 'led-signboards' ? 'ember' : 'gold'}
                  className="group flex h-full flex-col rounded-2xl p-4"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl bg-[#0A0B0F] ${service.aspectClass}`}
                  >
                    {service.visualType === 'logo-specimen' ? (
                      <LogoSpecimenVisual lang={lang} />
                    ) : service.visualType === 'canvas-specimen' ? (
                      <CanvasSpecimenVisual lang={lang} />
                    ) : (
                      service.image && (
                        <>
                          <Image
                            src={service.image}
                            alt={service.alt || service.title[lang]}
                            fill
                            referrerPolicy="no-referrer"
                            sizes={
                              service.id === 'led-signboards'
                                ? '(max-width: 1024px) 100vw, 58vw'
                                : '(max-width: 1024px) 100vw, 35vw'
                            }
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/82 via-transparent to-transparent"
                          />
                          <span className="absolute bottom-3 left-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5A00] tabular-nums">
                            {service.index}. {service.categoryLocalized[lang]}
                          </span>
                        </>
                      )
                    )}
                  </div>

                  <div className="mt-4 flex flex-1 flex-col">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#F6F0E6]">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C9C4BA]">
                      {service.description[lang]}
                    </p>
                    <div className="mt-3 mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.09em] text-[#D4B475]">
                      {service.specs.map((spec, sIdx) => (
                        <span key={spec} className="inline-flex items-center gap-2.5">
                          {sIdx > 0 && (
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                          )}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                      <Link
                        href={`/services/${service.id}`}
                        className="font-mono text-[11px] font-semibold text-[#D4B475] underline-offset-4 hover:text-[#FF5A00] hover:underline whitespace-nowrap"
                      >
                        Explore Service →
                      </Link>
                      <button
                        type="button"
                        onClick={() => onRequestQuote(service.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-[#181B24] px-4 py-1.5 text-xs font-bold text-[#F6F0E6] transition-all hover:border-[#FF5A00] hover:bg-[#FF5A00] hover:text-[#0A0B0F] whitespace-nowrap"
                      >
                        {UI_COPY.servicesSection.requestBtn[lang]}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
