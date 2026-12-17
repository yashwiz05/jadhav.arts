'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import Tilt3DCard from '@/components/Tilt3DCard';

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-[#0E1016] py-12 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-6 sm:gap-8">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
            {t.services.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
            {t.services.headline}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {t.services.items.map((service) => (
            <Tilt3DCard key={service.id} intensity={8} className="rounded-xl h-full">
              <a
                href={service.href}
                className="h-full group bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] hover:shadow-[0_14px_30px_-10px_rgba(249,115,22,0.28)] rounded-xl p-4 sm:p-5 plinth-3d flex flex-col justify-between gap-4 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#D4B475] font-semibold tabular-nums">
                    {service.index}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#D4B475] group-hover:text-[#F97316] transition-colors duration-150"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-[#F6F0E6] group-hover:text-[#D4B475] transition-colors">
                    {service.title}
                  </h3>
                  <span className="text-sm text-[#C9C4BA] block mt-0.5">
                    {service.subtitle}
                  </span>
                </div>
              </a>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
