'use client';

import Image from 'next/image';
import { HERO_IMAGES } from '@/lib/studio-data';
import { useLanguage, LanguageSwitcher } from '@/components/LanguageProvider';
import Tilt3DCard from '@/components/Tilt3DCard';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="bg-[#0A0B0F] studio-stage-glow text-[#F6F0E6] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-20 border-b border-[#D4B475]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Copy & Primary CTAs */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
              {t.hero.eyebrow}
            </p>
            <LanguageSwitcher variant="dark" />
          </div>

          <h1 className="font-display text-[clamp(2.15rem,4.5vw,3.75rem)] leading-[1.08] tracking-tight font-bold text-[#F6F0E6] text-balance">
            {t.hero.headline}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#C9C4BA] max-w-xl text-pretty">
            {t.hero.subheadline}
          </p>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 pt-1">
            <a
              href="#nameplates"
              className="inline-flex items-center justify-center px-6 py-3 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold shadow-[0_10px_28px_-6px_rgba(249,115,22,0.5)] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 min-h-[48px] rounded-full border border-[#D4B475]/45 bg-[#14161C] hover:border-[#F97316] hover:text-[#D4B475] text-[#F6F0E6] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Interactive 3D Layered Product Plinth Stack */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
          {/* Flagship Enhanced Real Studio Signboard in 3D Tilt Plinth */}
          <div className="col-span-12">
            <Tilt3DCard intensity={6} className="rounded-2xl">
              <a
                href="#nameplates"
                className="block bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] hover:shadow-[0_18px_42px_-12px_rgba(249,115,22,0.28)] rounded-2xl p-2.5 plinth-3d group transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
              >
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#050608] border border-[#D4B475]/20">
                  <Image
                    src={HERO_IMAGES.signboard}
                    alt="Enhanced Jadhav Arts illuminated 3D LED acrylic shopfront signboard"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0F]/35 via-transparent to-white/5"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 px-2 pb-0.5 gap-2">
                  <span className="text-xs font-semibold tracking-wide text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors truncate">
                    {t.brandDisplay} · {t.hero.cardNameplates}
                  </span>
                  <span className="text-[11px] font-mono text-[#D4B475] tabular-nums shrink-0">
                    3D LED Acrylic
                  </span>
                </div>
              </a>
            </Tilt3DCard>
          </div>

          <div className="col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
            <Tilt3DCard intensity={8} className="h-full rounded-xl">
              <a
                href="#nameplates"
                className="h-full bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] hover:shadow-[0_14px_30px_-10px_rgba(212,180,117,0.28)] rounded-xl p-2 plinth-3d flex flex-col justify-between group transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
              >
                <div className="relative w-full h-28 sm:h-28 rounded-lg overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.nameplate}
                    alt="Luxury backlit obsidian and brushed brass JADHAV ARTS 3D nameplate"
                    fill
                    priority
                    sizes="(max-width: 768px) 48vw, 13vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="text-xs font-semibold tracking-wide text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors block pt-2 px-1 truncate">
                  {t.hero.cardNameplates}
                </span>
              </a>
            </Tilt3DCard>

            <Tilt3DCard intensity={8} className="h-full rounded-xl">
              <a
                href="#number-plates"
                className="h-full bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] hover:shadow-[0_14px_30px_-10px_rgba(249,115,22,0.28)] rounded-xl p-2 plinth-3d flex flex-col justify-between group transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
              >
                <div className="relative w-full h-28 sm:h-28 rounded-lg overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.numberPlates}
                    alt="Custom embossed aluminium and 3D acrylic vehicle registration number plates"
                    fill
                    priority
                    sizes="(max-width: 768px) 48vw, 13vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="text-xs font-semibold tracking-wide text-[#F6F0E6] group-hover:text-[#FB923C] transition-colors block pt-2 px-1 truncate">
                  {t.hero.cardNumberPlates}
                </span>
              </a>
            </Tilt3DCard>

            <Tilt3DCard intensity={8} className="h-full rounded-xl">
              <a
                href="#stickers"
                className="h-full bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] hover:shadow-[0_14px_30px_-10px_rgba(212,180,117,0.28)] rounded-xl p-2 plinth-3d flex flex-col justify-between group transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
              >
                <div className="relative w-full h-28 sm:h-28 rounded-lg overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.stickers}
                    alt="Die-cut custom vehicle stickers and decals"
                    fill
                    priority
                    sizes="(max-width: 768px) 48vw, 13vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="text-xs font-semibold tracking-wide text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors block pt-2 px-1 truncate">
                  {t.hero.cardStickers}
                </span>
              </a>
            </Tilt3DCard>

            <Tilt3DCard intensity={8} className="h-full rounded-xl">
              <a
                href="#posters-banners"
                className="h-full bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] hover:shadow-[0_14px_30px_-10px_rgba(249,115,22,0.28)] rounded-xl p-2 plinth-3d flex flex-col justify-between group transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
              >
                <div className="relative w-full h-28 sm:h-28 rounded-lg overflow-hidden bg-[#050608]">
                  <Image
                    src={HERO_IMAGES.banners}
                    alt="Large-format poster and advertising banner printing"
                    fill
                    priority
                    sizes="(max-width: 768px) 48vw, 13vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <span className="text-xs font-semibold tracking-wide text-[#F6F0E6] group-hover:text-[#FB923C] transition-colors block pt-2 px-1 truncate">
                  {t.hero.cardBanners}
                </span>
              </a>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
