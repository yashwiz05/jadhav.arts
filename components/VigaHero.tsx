'use client';

import { useState, type MouseEvent } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowDownRight, MessageCircle, Power } from 'lucide-react';
import enhancedSignboardImg from '@/src/assets/images/jadhav_arts_enhanced_signboard_1797524152209.jpg';
import luxuryNameplateImg from '@/src/assets/images/jadhav_arts_luxury_nameplate_1797523147367.jpg';
import {
  EDITORIAL_COPY,
  STUDIO_INFO,
  UI_COPY,
  buildWhatsAppHref,
  getBrandLabel,
  type Lang,
} from '@/lib/studio-data';

interface VigaHeroProps {
  lang: Lang;
}

export default function VigaHero({ lang }: VigaHeroProps) {
  const [ledOn, setLedOn] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleBoardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleBoardLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const marqueeList = EDITORIAL_COPY.marqueeItems[lang];
  const quickWaHref = buildWhatsAppHref(
    lang === 'en'
      ? 'Hello Jadhav Arts (Vita), I would like to start a signage or printing project.'
      : lang === 'hi'
        ? 'नमस्कार जाधव आर्ट्स (विटा), मुझे साइनेज या प्रिंटिंग का नया प्रोजेक्ट शुरू करना है।'
        : 'नमस्कार जाधव आर्ट्स (विटा), मला सायनेज किंवा प्रिंटिंगचा नवीन प्रोजेक्ट सुरू करायचा आहे.'
  );

  return (
    <>
      {/* ─── STANDALONE HERO SECTION (#EFEFEB) ─── */}
      <section
        id="top"
        className="drafting-grid-light relative flex min-h-[92svh] w-full flex-col justify-between pt-20 pb-10 text-[#0A0B0F] sm:pt-24 sm:pb-12 perspective-stage"
      >
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0A0B0F]/65 sm:px-8 lg:px-10">
          <span className="truncate">{EDITORIAL_COPY.heroLeftSpec[lang]}</span>
          <span className="shrink-0 tabular-nums text-[#0A0B0F]/75">
            {STUDIO_INFO.phoneDisplay} · VITA, MH
          </span>
        </div>

        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <span className="mb-2 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#FF5A00] sm:text-[11px]">
              <span aria-hidden="true" className="h-1.5 w-5 bg-[#FF5A00]" />
              {EDITORIAL_COPY.heroSubLine[lang]}
              <span aria-hidden="true" className="h-1.5 w-5 bg-[#FF5A00]" />
            </span>

            <h1 className="flex flex-wrap items-center justify-center gap-x-[0.22em] select-none font-display text-[clamp(2.9rem,9vw,7.4rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[#0A0B0F]">
              <span>{lang === 'en' ? 'JADHAV' : 'जाधव'}</span>
              <span className="text-[#FF5A00]">
                {lang === 'en' ? 'ARTS' : 'आर्ट्स'}
              </span>
            </h1>

            <p className="mt-2 font-display text-[11px] font-bold uppercase tracking-[0.34em] text-[#0A0B0F]/70 sm:text-xs">
              {lang === 'en' ? 'जाधव आर्ट्स · विटा' : 'JADHAV ARTS · VITA'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-6 w-full max-w-[840px] sm:mt-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 left-[14%] h-5 w-[2px] bg-[#0A0B0F]/35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-[14%] h-5 w-[2px] bg-[#0A0B0F]/35"
            />

            <div
              onMouseMove={handleBoardMove}
              onMouseLeave={handleBoardLeave}
              style={{
                transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                transformStyle: 'preserve-3d',
                transition: tilt.active
                  ? 'transform 95ms ease-out'
                  : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`relative overflow-hidden rounded-2xl border-2 bg-[#0A0B0F] p-2 will-change-transform sm:p-2.5 ${
                ledOn
                  ? 'border-[#0A0B0F] shadow-[0_38px_72px_-20px_rgba(0,0,0,0.62),0_0_64px_-14px_rgba(255,90,0,0.58)]'
                  : 'border-[#0A0B0F]/70 shadow-[0_28px_56px_-22px_rgba(0,0,0,0.45)]'
              }`}
            >
              <div className="relative aspect-[16/8.4] w-full overflow-hidden rounded-xl bg-[#0A0B0F]">
                <Image
                  src={enhancedSignboardImg}
                  alt="Jadhav Arts illuminated 3D LED shopfront signboard reading Jadhav Arts जाधव आर्ट्स रेडियम डिजीटल प्रिटींग बंगल्याची अक्षरे"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 840px"
                  style={{
                    filter: ledOn
                      ? 'brightness(1.06) contrast(1.06) saturate(1.08)'
                      : 'brightness(0.45) contrast(0.95) saturate(0.4)',
                    transition: 'filter 420ms ease',
                  }}
                  className="object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: tilt.active ? 1 : 0,
                    background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.18), rgba(255, 90, 0, 0.08) 38%, transparent 70%)`,
                  }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FF5A00]/28 to-transparent transition-opacity duration-500"
                  style={{ opacity: ledOn ? 1 : 0 }}
                />

                <button
                  type="button"
                  onClick={() => setLedOn((v) => !v)}
                  aria-pressed={ledOn}
                  className={`absolute top-3 left-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] backdrop-blur-md transition-all sm:top-4 sm:left-4 ${
                    ledOn
                      ? 'border-[#FF5A00] bg-[#FF5A00] text-[#0A0B0F] shadow-[0_0_20px_-4px_rgba(255,90,0,0.85)]'
                      : 'border-white/25 bg-[#0A0B0F]/80 text-[#F6F0E6]'
                  }`}
                >
                  <Power className="h-3.5 w-3.5" aria-hidden="true" />
                  {ledOn
                    ? UI_COPY.hero.ledPowerOn[lang]
                    : UI_COPY.hero.ledPowerOff[lang]}
                </button>

                <span className="absolute top-3 right-3 rounded-full bg-[#0A0B0F]/82 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D4B475] backdrop-blur-md sm:top-4 sm:right-4">
                  {getBrandLabel(lang)} · {STUDIO_INFO.rating}★
                </span>
              </div>
            </div>

            <div className="hidden lg:block absolute -right-10 -bottom-5 w-44 overflow-hidden rounded-xl border-2 border-[#FF5A00] bg-[#0A0B0F] p-1 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={luxuryNameplateImg}
                  alt="Backlit obsidian and brass Jadhav Arts bungalow nameplate"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="176px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#D4B475]">
                <span>{lang === 'en' ? 'Nameplate' : 'नेमप्लेट'}</span>
                <span className="text-[#FF5A00]">LED 3D</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mx-auto flex w-full max-w-[1360px] flex-col justify-between gap-4 border-t border-black/12 px-5 pt-5 sm:flex-row sm:items-end sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A0B0F] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#F6F0E6] transition-colors hover:bg-[#FF5A00] hover:text-[#0A0B0F] whitespace-nowrap"
            >
              {UI_COPY.hero.primaryCta[lang]}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={quickWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/20 bg-white/80 px-5 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#0A0B0F] backdrop-blur-sm transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00] whitespace-nowrap"
            >
              <MessageCircle
                className="h-4 w-4 text-[#FF5A00]"
                aria-hidden="true"
              />
              {UI_COPY.hero.secondaryCta[lang]}
            </a>
          </div>

          <p className="max-w-xs text-xs font-medium leading-snug text-[#0A0B0F]/80 sm:text-right">
            {EDITORIAL_COPY.heroTagline[lang]}
          </p>
        </div>
      </section>

      {/* ─── STANDALONE CRAFT BLUEPRINT SECTION (#0A0B0F) ─── */}
      <section
        id="blueprint"
        className="drafting-grid-dark relative flex w-full flex-col justify-between border-t border-[#FF5A00]/25 text-[#F6F0E6]"
      >
        <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF5A00]">
              {STUDIO_INFO.brandName} · {STUDIO_INFO.city[lang]}
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F6F0E6]">
              {EDITORIAL_COPY.statementHeading[lang]}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C9C4BA] sm:text-base">
              {EDITORIAL_COPY.statementBody[lang]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:col-span-4"
          >
            <div className="w-full max-w-[360px] rounded-2xl border border-[#FF5A00]/35 bg-[#0F1117]/92 p-5 shadow-[0_32px_64px_-18px_rgba(0,0,0,0.88),0_0_40px_-14px_rgba(255,90,0,0.22)]">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9C4BA]">
                <span className="font-semibold text-[#F6F0E6]">JA-LED 300</span>
                <span className="text-[#FF5A00]">12 MM ACP · IP65</span>
              </div>

              <svg
                viewBox="0 0 320 190"
                className="w-full"
                role="img"
                aria-label="Technical cross-section diagram of a 3D backlit acrylic LED signboard"
              >
                <line x1="62" y1="22" x2="258" y2="22" stroke="#FF5A00" strokeWidth="1" />
                <line x1="62" y1="16" x2="62" y2="28" stroke="#FF5A00" strokeWidth="1" />
                <line x1="258" y1="16" x2="258" y2="28" stroke="#FF5A00" strokeWidth="1" />
                <text x="160" y="15" textAnchor="middle" fill="#FF5A00" fontSize="10" fontFamily="monospace">
                  16 IN / 406 MM
                </text>

                <rect x="62" y="42" width="196" height="16" rx="1" fill="#1F2430" stroke="#F6F0E6" strokeWidth="1.2" />
                <rect x="86" y="58" width="148" height="6" fill="#FF5A00" opacity="0.9" />
                <rect x="136" y="64" width="48" height="66" fill="#151821" stroke="#D4B475" strokeWidth="1.4" />
                <line x1="148" y1="64" x2="148" y2="130" stroke="#D4B475" strokeDasharray="3 3" strokeWidth="0.9" />
                <line x1="172" y1="64" x2="172" y2="130" stroke="#D4B475" strokeDasharray="3 3" strokeWidth="0.9" />
                <rect x="62" y="130" width="196" height="20" rx="2" fill="#F6F0E6" stroke="#FF5A00" strokeWidth="1.4" />

                <line x1="274" y1="42" x2="274" y2="150" stroke="#C9C4BA" strokeWidth="0.8" strokeDasharray="2 2" />
                <line x1="268" y1="42" x2="280" y2="42" stroke="#C9C4BA" strokeWidth="0.9" />
                <line x1="268" y1="150" x2="280" y2="150" stroke="#C9C4BA" strokeWidth="0.9" />
                <text x="285" y="100" fill="#D4B475" fontSize="9.5" fontFamily="monospace">
                  12mm
                </text>

                <text x="160" y="176" textAnchor="middle" fill="#C9C4BA" fontSize="9" fontFamily="monospace">
                  CAST ACRYLIC · 2700K LED HALO · SS STANDOFF
                </text>
              </svg>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B475]">
                {STUDIO_INFO.phoneDisplay}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#C9C4BA]">
                {STUDIO_INFO.address[lang]}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F6F0E6]/75">
              <span>LED 3D</span>
              <span className="text-[#FF5A00]">/</span>
              <span>MH 10</span>
              <span className="text-[#FF5A00]">/</span>
              <span>UV</span>
              <span className="text-[#FF5A00]">/</span>
              <span>CANVAS</span>
            </div>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-white/12 bg-[#07080B] py-4 select-none"
        >
          <div className="marquee-track items-center gap-10 font-display text-[clamp(1.7rem,4vw,3.1rem)] font-extrabold uppercase leading-none tracking-[-0.025em] text-[#F6F0E6]">
            {[...marqueeList, ...marqueeList].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span className={idx % 3 === 1 ? 'text-[#FF5A00]' : 'text-[#F6F0E6]'}>
                  {item}
                </span>
                <span className="inline-block h-3 w-3 rotate-45 bg-[#FF5A00]" />
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
