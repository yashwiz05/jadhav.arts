'use client';

import type { Lang } from '@/lib/studio-data';

export function LogoSpecimenVisual({ lang }: { lang: Lang }) {
  const gridLabel =
    lang === 'en'
      ? 'Vector Master Grid'
      : lang === 'hi'
        ? 'वेक्टर लोगो ग्रिड'
        : 'वेक्टर लोगो ग्रिड';
  const sectorLabel =
    lang === 'en'
      ? 'Shop · Dairy · Clinic · Retail'
      : lang === 'hi'
        ? 'दुकान · डेयरी · क्लिनिक · व्यवसाय'
        : 'दुकान · डेअरी · क्लिनिक · व्यवसाय';
  const colourLabel =
    lang === 'en'
      ? 'CMYK & Pantone'
      : lang === 'hi'
        ? 'प्रिंट-रेडी रंग'
        : 'प्रिंट-रेडी रंग';

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E1015] p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,180,117,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,180,117,0.5) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B475]/85">
        <span>{gridLabel}</span>
        <span>CDR · PDF · PNG</span>
      </div>

      <div className="relative my-3 flex items-center justify-center gap-5">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#D4B475]/55 bg-gradient-to-br from-[#191B23] to-[#0A0B0F] shadow-[inset_0_1px_0_rgba(246,240,230,0.18),0_16px_32px_-10px_rgba(0,0,0,0.9)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-lg border border-dashed border-[#D4B475]/30"
          />
          <span className="font-display text-3xl font-extrabold tracking-tight text-[#D4B475]">
            JA
          </span>
        </div>

        <div className="flex flex-col">
          <span className="font-display text-xl font-bold leading-none text-[#F6F0E6] sm:text-2xl">
            जाधव आर्ट्स
          </span>
          <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4B475]">
            Jadhav Arts
          </span>
          <span className="mt-1 text-[11px] text-[#C9C4BA]/80">{sectorLabel}</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-white/[0.08] pt-3">
        <div className="flex items-center gap-2">
          <span
            className="h-4 w-4 rounded-sm border border-white/20 bg-[#0A0B0F]"
            title="Obsidian #0A0B0F"
          />
          <span
            className="h-4 w-4 rounded-sm border border-white/15 bg-[#D4B475]"
            title="Brushed Gold #D4B475"
          />
          <span
            className="h-4 w-4 rounded-sm border border-white/15 bg-[#F97316]"
            title="Ember Orange #F97316"
          />
          <span
            className="h-4 w-4 rounded-sm border border-black/20 bg-[#F6F0E6]"
            title="Warm Ivory #F6F0E6"
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C9C4BA]/75">
          {colourLabel}
        </span>
      </div>
    </div>
  );
}

export function CanvasSpecimenVisual({
  lang,
  compact = false,
}: {
  lang: Lang;
  compact?: boolean;
}) {
  const frames = [
    {
      label: '12 × 16 in',
      sub:
        lang === 'en'
          ? 'Walnut Finish'
          : lang === 'hi'
            ? 'वॉलनट फ्रेम'
            : 'वॉलनट फ्रेम',
      caption:
        lang === 'en' ? 'Family' : lang === 'hi' ? 'फैमिली' : 'फॅमिली',
      borderClass: 'border-[#7C5A3B] bg-[#16120F]',
      innerGradient:
        'linear-gradient(155deg, #2D2620 0%, #1C1916 55%, #3C2C1E 100%)',
      accentClass: 'bg-[#D4B475]/25',
      heightClass: compact ? 'h-32 sm:h-36' : 'h-40 sm:h-52',
    },
    {
      label: '18 × 24 in',
      sub:
        lang === 'en'
          ? 'Gold Edge Shadow Box'
          : lang === 'hi'
            ? 'गोल्ड एज फ्रेम'
            : 'गोल्ड एज फ्रेम',
      caption:
        lang === 'en' ? 'Wedding' : lang === 'hi' ? 'वेडिंग' : 'वेडिंग',
      borderClass: 'border-[#D4B475]/75 bg-[#0F1014]',
      innerGradient:
        'linear-gradient(160deg, #1E1C19 0%, #0F1014 48%, #472814 100%)',
      accentClass: 'bg-[#F97316]/30',
      heightClass: compact ? 'h-36 sm:h-40' : 'h-48 sm:h-60',
    },
    {
      label: '24 × 36 in',
      sub:
        lang === 'en'
          ? 'Matte Black Gallery'
          : lang === 'hi'
            ? 'मैट ब्लैक फ्रेम'
            : 'मॅट ब्लॅक फ्रेम',
      caption:
        lang === 'en' ? 'Wall Art' : lang === 'hi' ? 'वॉल आर्ट' : 'वॉल आर्ट',
      borderClass: 'border-[#2B2E38] bg-[#0B0C10]',
      innerGradient:
        'linear-gradient(165deg, #191B22 0%, #111318 60%, #2D2419 100%)',
      accentClass: 'bg-[#D4B475]/20',
      heightClass: compact ? 'h-32 sm:h-36' : 'h-40 sm:h-52',
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#171920] via-[#121318] to-[#0A0B0F] p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgba(212, 180, 117, 0.2), transparent 72%)',
        }}
      />

      <div className="relative my-auto flex items-end justify-center gap-4 sm:gap-7">
        {frames.map((frame) => (
          <div key={frame.label} className="flex flex-col items-center">
            <div
              className={`relative flex aspect-[3/4] ${frame.heightClass} flex-col justify-between overflow-hidden rounded-sm border-[5px] p-2 shadow-[0_22px_40px_-14px_rgba(0,0,0,0.92),inset_0_0_0_1px_rgba(246,240,230,0.12)] transition-transform duration-300 group-hover:-translate-y-1 ${frame.borderClass}`}
            >
              <div
                className="relative flex h-full w-full flex-col justify-end overflow-hidden p-2.5"
                style={{ background: frame.innerGradient }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0px, transparent 1px, transparent 3px)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className={`mx-auto mb-auto mt-2 h-8 w-8 rounded-full blur-md ${frame.accentClass}`}
                />
                <span className="relative font-display text-[11px] font-semibold tracking-tight text-[#F6F0E6]/90">
                  {frame.caption}
                </span>
                <span className="relative font-mono text-[9px] uppercase tracking-[0.12em] text-[#D4B475]/85">
                  380 GSM
                </span>
              </div>
            </div>
            <span className="mt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#F6F0E6] tabular-nums">
              {frame.label}
            </span>
            {!compact && (
              <span className="text-[11px] text-[#C9C4BA]/75">{frame.sub}</span>
            )}
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4B475]/85">
        <span>
          {lang === 'en'
            ? 'Stretched Cotton Canvas'
            : lang === 'hi'
              ? 'स्ट्रेच्ड कॉटन कैनवास'
              : 'स्ट्रेच्ड कॉटन कॅनव्हास'}
        </span>
        <span>
          {lang === 'en'
            ? 'Custom Sizes Ready'
            : lang === 'hi'
              ? 'कस्टम साइज़ उपलब्ध'
              : 'कस्टम साईज उपलब्ध'}
        </span>
      </div>
    </div>
  );
}
