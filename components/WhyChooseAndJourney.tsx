'use client';

import { motion } from 'motion/react';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/business-config';
import { HOW_IT_WORKS_STEPS, WHY_CHOOSE_ITEMS } from '@/lib/service-details';
import type { Lang } from '@/lib/studio-data';

export default function WhyChooseAndJourney({ lang }: { lang: Lang }) {
  return (
    <section
      id="about"
      className="relative border-t border-black/10 bg-[#EFEFEB] py-20 text-[#0A0B0F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Why Choose Jadhav Arts */}
        <div className="mb-16">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
            {lang === 'en'
              ? 'Why Choose Jadhav Arts'
              : lang === 'hi'
                ? 'जाधव आर्ट्स क्यों चुनें'
                : 'जाधव आर्ट्स का निवडावे'}
          </p>
          <h2 className="max-w-2xl font-display text-[clamp(2rem,3.9vw,3.3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0A0B0F]">
            {lang === 'en'
              ? 'Practical signage and printing craft, built around real local needs.'
              : lang === 'hi'
                ? 'व्यावहारिक साइनेज और प्रिंटिंग सेवा — आपके व्यवसाय और घर के लिए।'
                : 'तुमच्या व्यवसाय व घरासाठी विश्वासार्ह सायनेज आणि प्रिंटिंग सेवा.'}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title.en}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-black/12 bg-white p-6"
              >
                <span className="font-mono text-xs font-bold text-[#FF5A00] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#0A0B0F]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#0A0B0F]/75">
                  {item.description[lang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6-Step Customer Journey */}
        <div className="border-t border-black/12 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
                {lang === 'en' ? 'How It Works' : lang === 'hi' ? 'काम की प्रक्रिया' : 'कामाची पद्धत'}
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold tracking-[-0.03em] text-[#0A0B0F]">
                {lang === 'en'
                  ? 'Six clear steps from idea to finished delivery.'
                  : lang === 'hi'
                    ? 'विचार से डिलीवरी तक 6 आसान चरण।'
                    : 'कल्पनेपासून डिलिव्हरीपर्यंत ६ सोपे टप्पे.'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((st) => (
              <div
                key={st.num}
                className="flex flex-col rounded-2xl border border-black/12 bg-white/85 p-5"
              >
                <span className="font-mono text-xs font-bold text-[#FF5A00] tabular-nums">
                  Step {st.num}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0A0B0F]">
                  {st.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#0A0B0F]/75">
                  {st.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Honest Reviews & Verified Studio Card (Zero Fabricated Testimonials) */}
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-3xl border border-black/15 bg-[#0A0B0F] p-7 text-[#F6F0E6] sm:p-9 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4B475]">
              Customer Reviews
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F6F0E6]">
              {BUSINESS_CONFIG.reviewLabel[lang]}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#C9C4BA]">
              {lang === 'en'
                ? 'We only publish genuine customer reviews. Visit our Google listing to read real feedback from Vita customers or share your experience after your order.'
                : lang === 'hi'
                  ? 'हम केवल असली ग्राहक समीक्षाएं दिखाते हैं। विटा के ग्राहकों के वास्तविक अनुभव पढ़ने या अपनी समीक्षा जोड़ने के लिए हमारी गूगल लिस्टिंग देखें।'
                  : 'आम्ही फक्त खऱ्या ग्राहक प्रतिक्रिया दाखवतो. विट्यातील ग्राहकांचे अभिप्राय वाचण्यासाठी आमची गुगल लिस्टिंग पहा.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={BUSINESS_CONFIG.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF5A00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0A0B0F] hover:brightness-110 whitespace-nowrap"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              View on Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
