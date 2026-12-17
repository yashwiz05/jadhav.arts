'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Sun } from 'lucide-react';
import { HERO_IMAGES, buildWhatsAppHref } from '@/lib/studio-data';
import { useLanguage } from '@/components/LanguageProvider';
import ThreeDNameplateStudio, {
  type FinishKey,
} from '@/components/ThreeDNameplateStudio';
import Tilt3DCard from '@/components/Tilt3DCard';

const FINISH_KEYS: FinishKey[] = [
  'obsidian-brass',
  'emerald-gold',
  'sapphire-pearl',
];

const VEHICLE_KEYS = ['bike', 'car', 'commercial'] as const;
const PLATE_STYLE_KEYS = ['embossed', 'acrylic3d', 'radium'] as const;
const STICKER_KEYS = ['bike', 'car', 'lettering'] as const;
const FORMAT_KEYS = ['posters', 'flex', 'backdrops'] as const;

function splitPlateLines(raw: string): [string, string] {
  const cleaned = raw.trim().toUpperCase() || 'MH 10 JA 9481';
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 3) {
    const mid = Math.ceil(parts.length / 2);
    return [parts.slice(0, mid).join(' '), parts.slice(mid).join(' ')];
  }
  if (cleaned.length > 5) {
    const half = Math.ceil(cleaned.length / 2);
    return [cleaned.slice(0, half), cleaned.slice(half)];
  }
  return ['MH 10', cleaned];
}

export default function ProductShowcases() {
  const { t } = useLanguage();
  const [platePrimary, setPlatePrimary] = useState('JADHAV');
  const [plateSecondary, setPlateSecondary] = useState('ARTS');
  const [backlit, setBacklit] = useState(true);
  const [finishId, setFinishId] = useState<FinishKey>('obsidian-brass');

  const [vehiclePlateNumber, setVehiclePlateNumber] = useState('MH 10 JA 9481');
  const [vehicleType, setVehicleType] = useState<(typeof VEHICLE_KEYS)[number]>('car');
  const [plateStyle, setPlateStyle] = useState<(typeof PLATE_STYLE_KEYS)[number]>('embossed');

  const [stickerId, setStickerId] = useState<(typeof STICKER_KEYS)[number]>('bike');
  const [formatId, setFormatId] = useState<(typeof FORMAT_KEYS)[number]>('posters');

  const activeFinishLabel = t.showcases.nameplates.finishes[finishId];
  const activeVehicleLabel = t.showcases.numberPlates.vehicles[vehicleType];
  const activePlateStyle = t.showcases.numberPlates.styles[plateStyle];
  const activeSticker = t.showcases.stickers.styles[stickerId];
  const activeFormat = t.showcases.posters.formats[formatId];

  const cleanPrimary = platePrimary.trim() || 'JADHAV';
  const cleanSecondary = plateSecondary.trim();
  const cleanVehiclePlate = (vehiclePlateNumber.trim() || 'MH 10 JA 9481').toUpperCase();
  const [bikeTopLine, bikeBottomLine] = splitPlateLines(cleanVehiclePlate);

  const isYellowCommercial = vehicleType === 'commercial';
  const isBlackAcrylic = !isYellowCommercial && plateStyle === 'acrylic3d';

  return (
    <>
      {/* SECTION 05 — INTERACTIVE 3D SIGNATURE NAMEPLATES STUDIO */}
      <section
        id="nameplates"
        className="bg-[#0A0B0F] studio-stage-glow text-[#F6F0E6] py-12 sm:py-16 lg:py-24 border-y border-[#D4B475]/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Configurator Controls */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
                  {t.showcases.nameplates.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
                  {t.showcases.nameplates.headline}
                </h2>
                <p className="text-sm sm:text-base text-[#C9C4BA] mt-3 leading-relaxed">
                  {t.showcases.nameplates.description}
                </p>
              </div>

              {/* 3D Customizer Controls Card */}
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475]/45 transition-colors rounded-2xl p-4 sm:p-5 plinth-3d flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="nameplate-primary-input"
                      className="text-xs font-medium text-[#C9C4BA]"
                    >
                      {t.showcases.nameplates.primaryLabel}
                    </label>
                    <input
                      id="nameplate-primary-input"
                      type="text"
                      maxLength={16}
                      value={platePrimary}
                      onChange={(e) => setPlatePrimary(e.target.value)}
                      placeholder={t.showcases.nameplates.primaryPlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#181A20] border border-[#D4B475]/25 focus:border-[#F97316] focus:outline-none text-sm font-medium text-[#F6F0E6] placeholder:text-[#7E7A72]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="nameplate-secondary-input"
                      className="text-xs font-medium text-[#C9C4BA]"
                    >
                      {t.showcases.nameplates.secondaryLabel}
                    </label>
                    <input
                      id="nameplate-secondary-input"
                      type="text"
                      maxLength={20}
                      value={plateSecondary}
                      onChange={(e) => setPlateSecondary(e.target.value)}
                      placeholder={t.showcases.nameplates.secondaryPlaceholder}
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#181A20] border border-[#D4B475]/25 focus:border-[#F97316] focus:outline-none text-sm font-medium text-[#F6F0E6] placeholder:text-[#7E7A72]"
                    />
                  </div>
                </div>

                {/* Rich Finish Swatches + LED Halo Toggle */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label={t.showcases.nameplates.finishAriaLabel}
                  >
                    {FINISH_KEYS.map((key) => {
                      const selected = key === finishId;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setFinishId(key)}
                          className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                            selected
                              ? 'bg-[#D4B475] text-[#0A0B0F] font-semibold'
                              : 'bg-[#181A20] text-[#C9C4BA] border border-[#D4B475]/25 hover:border-[#F97316] hover:text-[#F6F0E6]'
                          }`}
                        >
                          {t.showcases.nameplates.finishes[key]}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    aria-pressed={backlit}
                    onClick={() => setBacklit((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      backlit
                        ? 'bg-[#181A20] text-[#F6F0E6] border border-[#F97316]'
                        : 'bg-[#181A20]/70 text-[#9A958C] border border-[#D4B475]/20 hover:text-[#D4B475]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-[#D4B475]" aria-hidden="true" />
                    <span>{t.showcases.nameplates.ledHalo}</span>
                  </button>
                </div>
              </div>

              <a
                href={buildWhatsAppHref(
                  t.showcases.nameplates.whatsappTemplate(
                    cleanPrimary,
                    cleanSecondary,
                    activeFinishLabel,
                    backlit
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold shadow-[0_10px_28px_-6px_rgba(249,115,22,0.5)] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all duration-150 sm:w-fit whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
              >
                <span>{t.showcases.nameplates.cta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Right Column: Live Interactive Three.js 3D Nameplate Canvas */}
            <div className="lg:col-span-7">
              <ThreeDNameplateStudio
                primaryText={cleanPrimary}
                secondaryText={cleanSecondary}
                finish={finishId}
                backlit={backlit}
              />
            </div>
          </div>

          {/* 3D Tilted Showcase Pair: Enhanced Shopfront Signboard + Architectural Residential Plaque */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <Tilt3DCard intensity={6} className="rounded-2xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] transition-colors rounded-2xl p-2.5 plinth-3d h-full flex flex-col justify-between group">
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#050608] border border-[#D4B475]/20">
                  <Image
                    src={HERO_IMAGES.signboard}
                    alt="Enhanced Jadhav Arts illuminated 3D LED acrylic shopfront signboard"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 px-2 pb-0.5 text-xs">
                  <span className="font-medium text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors">
                    {t.brandDisplay} · Vita Studio Signboard
                  </span>
                  <span className="font-mono text-[11px] text-[#D4B475] tabular-nums">
                    3D LED Acrylic
                  </span>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={6} className="rounded-2xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] transition-colors rounded-2xl p-2.5 plinth-3d h-full flex flex-col justify-between group">
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#050608] border border-[#D4B475]/20">
                  <Image
                    src={HERO_IMAGES.nameplate}
                    alt="Luxury backlit obsidian and brushed brass JADHAV ARTS 3D nameplate on basalt wall"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 px-2 pb-0.5 text-xs">
                  <span className="font-medium text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors">
                    {t.brandDisplay} · Architectural Brass Plaque
                  </span>
                  <span className="font-mono text-[11px] text-[#D4B475] tabular-nums">
                    2700K Halo LED
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* SECTION 06 — VEHICLE NUMBER PLATES */}
      <section
        id="number-plates"
        className="bg-[#0E1016] border-b border-[#D4B475]/25 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Controls Column */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
                {t.showcases.numberPlates.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
                {t.showcases.numberPlates.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#C9C4BA] mt-3 leading-relaxed max-w-lg">
                {t.showcases.numberPlates.description}
              </p>
            </div>

            <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475]/45 transition-colors rounded-2xl p-4 sm:p-5 plinth-3d flex flex-col gap-4">
              {/* Registration Number Input */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="vehicle-plate-input"
                  className="text-xs font-semibold text-[#F6F0E6]"
                >
                  {t.showcases.numberPlates.plateInputLabel}
                </label>
                <input
                  id="vehicle-plate-input"
                  type="text"
                  maxLength={14}
                  value={vehiclePlateNumber}
                  onChange={(e) => setVehiclePlateNumber(e.target.value)}
                  placeholder={t.showcases.numberPlates.platePlaceholder}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#181A20] border border-[#D4B475]/30 focus:border-[#F97316] focus:outline-none text-sm font-mono font-semibold tracking-widest uppercase text-[#F6F0E6] placeholder:text-[#7E7A72]"
                />
              </div>

              {/* Vehicle Type Selector */}
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.showcases.numberPlates.vehicleAriaLabel}
              >
                {VEHICLE_KEYS.map((key) => {
                  const selected = key === vehicleType;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setVehicleType(key)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-[#D4B475] text-[#0A0B0F] font-semibold'
                          : 'bg-[#181A20] text-[#C9C4BA] border border-[#D4B475]/25 hover:border-[#F97316] hover:text-[#F6F0E6]'
                      }`}
                    >
                      {t.showcases.numberPlates.vehicles[key]}
                    </button>
                  );
                })}
              </div>

              {/* Plate Style Selector */}
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.showcases.numberPlates.styleAriaLabel}
              >
                {PLATE_STYLE_KEYS.map((key) => {
                  const selected = key === plateStyle;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPlateStyle(key)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-[#F97316] text-[#0A0B0F] font-semibold'
                          : 'bg-[#181A20] text-[#C9C4BA] border border-[#D4B475]/25 hover:border-[#D4B475] hover:text-[#F6F0E6]'
                      }`}
                    >
                      {t.showcases.numberPlates.styles[key].label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-[#C9C4BA] leading-relaxed">
                {activePlateStyle.note}
              </p>
            </div>

            <a
              href={buildWhatsAppHref(
                t.showcases.numberPlates.whatsappTemplate(
                  cleanVehiclePlate,
                  activeVehicleLabel,
                  activePlateStyle.label
                )
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold shadow-[0_10px_28px_-6px_rgba(249,115,22,0.5)] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all duration-150 sm:w-fit whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
            >
              <span>{t.showcases.numberPlates.cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Right Column: Live 3D Interactive Plate Preview + Real Studio Photo */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <Tilt3DCard intensity={9} className="rounded-2xl">
              <div className="bg-[#14161C] border border-[#D4B475]/30 hover:border-[#F97316] transition-colors rounded-2xl p-4 sm:p-5 plinth-3d flex flex-col gap-3">
                <div className="flex items-center justify-between text-[11px] text-[#D4B475] font-medium">
                  <span>{t.showcases.numberPlates.livePreviewLabel}</span>
                  <span className="font-mono text-[#C9C4BA]">
                    {activeVehicleLabel} · {activePlateStyle.label}
                  </span>
                </div>

                {/* Tactile 3D Registration Plate Stage */}
                <div className="py-4 px-2 flex items-center justify-center bg-[#0A0B0F] rounded-xl border border-[#D4B475]/20">
                  <div
                    className={`relative transition-all duration-200 border-2 rounded-lg shadow-[0_18px_35px_-10px_rgba(0,0,0,0.85)] flex items-center ${
                      vehicleType === 'bike'
                        ? 'w-56 sm:w-64 min-h-[108px] px-4 py-3'
                        : 'w-full max-w-[420px] min-h-[82px] px-4 py-3'
                    } ${
                      isYellowCommercial
                        ? 'bg-gradient-to-b from-[#FFD23F] to-[#E6B800] border-[#1E1E1E] text-[#111318]'
                        : isBlackAcrylic
                          ? 'bg-gradient-to-b from-[#1A1D24] to-[#090A0D] border-[#D4B475]/80 text-[#F6F0E6]'
                          : 'bg-gradient-to-b from-[#FFFFFF] to-[#EAE5DC] border-[#181A20] text-[#0A0B0F]'
                    }`}
                  >
                    {/* Corner Mounting Rivets */}
                    <span
                      className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-gradient-to-br from-slate-200 to-slate-500 border border-black/30"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gradient-to-br from-slate-200 to-slate-500 border border-black/30"
                      aria-hidden="true"
                    />

                    {/* IND Side Strip */}
                    <div
                      className={`shrink-0 flex flex-col items-center justify-center pr-2.5 mr-2.5 border-r ${
                        isBlackAcrylic ? 'border-white/15' : 'border-black/15'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border-2 border-[#1D4ED8] flex items-center justify-center text-[7px] font-bold text-[#1D4ED8]">
                        •
                      </span>
                      <span
                        className={`text-[9px] font-mono font-bold tracking-wider mt-0.5 ${
                          isBlackAcrylic ? 'text-[#60A5FA]' : 'text-[#1D4ED8]'
                        }`}
                      >
                        IND
                      </span>
                    </div>

                    {/* Plate Typography */}
                    <div className="flex-1 text-center select-none overflow-hidden">
                      {vehicleType === 'bike' ? (
                        <div className="flex flex-col items-center leading-tight">
                          <span
                            className={`font-display text-2xl sm:text-3xl font-bold tracking-[0.14em] tabular-nums ${
                              isBlackAcrylic
                                ? '[text-shadow:0_2px_0_#000,0_3px_8px_rgba(255,255,255,0.2)]'
                                : '[text-shadow:0_1px_0_rgba(255,255,255,0.65)]'
                            }`}
                          >
                            {bikeTopLine}
                          </span>
                          <span
                            className={`font-display text-2xl sm:text-3xl font-bold tracking-[0.14em] tabular-nums ${
                              isBlackAcrylic
                                ? '[text-shadow:0_2px_0_#000,0_3px_8px_rgba(255,255,255,0.2)]'
                                : '[text-shadow:0_1px_0_rgba(255,255,255,0.65)]'
                            }`}
                          >
                            {bikeBottomLine}
                          </span>
                        </div>
                      ) : (
                        <span
                          className={`font-display text-2xl sm:text-3xl font-bold tracking-[0.14em] tabular-nums whitespace-nowrap block truncate ${
                            isBlackAcrylic
                              ? '[text-shadow:0_2px_0_#000,0_3px_8px_rgba(255,255,255,0.2)]'
                              : '[text-shadow:0_1px_0_rgba(255,255,255,0.65)]'
                          }`}
                        >
                          {cleanVehiclePlate}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={6} className="rounded-2xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] transition-colors rounded-2xl p-2.5 plinth-3d">
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.numberPlates}
                    alt="Custom embossed aluminium and black 3D acrylic Indian vehicle registration number plates reading MH 10 JA 9481"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* SECTION 07 — VEHICLE STICKERS */}
      <section id="stickers" className="bg-[#0A0B0F] py-12 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 lg:order-2 flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
                {t.showcases.stickers.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
                {t.showcases.stickers.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#C9C4BA] mt-3 leading-relaxed max-w-lg">
                {t.showcases.stickers.description}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t.showcases.stickers.styleAriaLabel}
            >
              {STICKER_KEYS.map((key) => {
                const style = t.showcases.stickers.styles[key];
                const selected = key === stickerId;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStickerId(key)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#D4B475] text-[#0A0B0F] font-semibold'
                        : 'bg-[#14161C] text-[#C9C4BA] border border-[#D4B475]/25 hover:border-[#F97316] hover:text-[#F6F0E6]'
                    }`}
                  >
                    {style.label}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-[#C9C4BA] bg-[#14161C] border border-[#D4B475]/25 rounded-xl px-4 py-3 plinth-3d">
              {activeSticker.note}
            </p>

            <a
              href={buildWhatsAppHref(
                t.showcases.stickers.whatsappTemplate(activeSticker.label)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(249,115,22,0.5)] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all duration-150 sm:w-fit whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
            >
              <span>{t.showcases.stickers.cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <Tilt3DCard intensity={7} className="rounded-2xl">
              <div className="relative bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] transition-colors rounded-2xl p-2.5 plinth-3d overflow-hidden">
                <div className="relative w-full h-56 sm:h-80 lg:h-[360px] rounded-xl overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.stickers}
                    alt="Die-cut custom vehicle stickers and decals including 4x4, Adventure, and racing stripes"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-br from-[#F97316] to-[#D4B475] vinyl-peel"
                  aria-hidden="true"
                />
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* SECTION 08 — POSTERS & BANNERS */}
      <section
        id="posters-banners"
        className="bg-[#0E1016] border-t border-[#D4B475]/25 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
                {t.showcases.posters.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
                {t.showcases.posters.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#C9C4BA] mt-3 leading-relaxed max-w-lg">
                {t.showcases.posters.description}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t.showcases.posters.formatAriaLabel}
            >
              {FORMAT_KEYS.map((key) => {
                const fmt = t.showcases.posters.formats[key];
                const selected = key === formatId;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFormatId(key)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#D4B475] text-[#0A0B0F] font-semibold'
                        : 'bg-[#14161C] text-[#C9C4BA] border border-[#D4B475]/25 hover:border-[#F97316] hover:text-[#F6F0E6]'
                    }`}
                  >
                    {fmt.label}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-[#C9C4BA] bg-[#14161C] border border-[#D4B475]/25 rounded-xl px-4 py-3 plinth-3d">
              {activeFormat.note}
            </p>

            <a
              href={buildWhatsAppHref(
                t.showcases.posters.whatsappTemplate(activeFormat.label)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(249,115,22,0.5)] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all duration-150 sm:w-fit whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
            >
              <span>{t.showcases.posters.cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <Tilt3DCard intensity={7} className="rounded-2xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] transition-colors rounded-2xl p-2.5 plinth-3d">
                <div className="relative w-full h-56 sm:h-80 lg:h-[360px] rounded-xl overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.banners}
                    alt="Large-format commercial poster and vinyl banner printing"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>
    </>
  );
}
