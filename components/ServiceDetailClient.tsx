'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  MessageCircle,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';
import VigaNavbar from '@/components/VigaNavbar';
import {
  CanvasSpecimenVisual,
  LogoSpecimenVisual,
} from '@/components/StudioSpecimens';
import { SERVICE_DETAILS, SERVICE_SLUGS } from '@/lib/service-details';
import {
  STUDIO_INFO,
  buildWhatsAppHref,
  getBrandLabel,
  type Lang,
  type ServiceId,
} from '@/lib/studio-data';

export default function ServiceDetailClient({ slug }: { slug: ServiceId }) {
  const [lang, setLang] = useState<Lang>('en');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const service = SERVICE_DETAILS[slug];

  const waHref = buildWhatsAppHref(
    lang === 'en'
      ? `Hello Jadhav Arts (Vita), I would like a quotation for ${service.headline.en}.`
      : lang === 'hi'
        ? `नमस्कार जाधव आर्ट्स (विटा), मुझे ${service.headline.hi} के लिए कोटेशन चाहिए।`
        : `नमस्कार जाधव आर्ट्स (विटा), मला ${service.headline.mr} साठी कोटेशन हवे आहे.`
  );

  return (
    <div lang={lang} className="min-h-screen bg-[#0A0B0F] text-[#F6F0E6]">
      <VigaNavbar lang={lang} onLangChange={setLang} />

      <main className="pt-20">
        {/* Top Hero */}
        <section className="drafting-grid-light border-b border-black/10 py-14 text-[#0A0B0F] sm:py-20">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
            <Link
              href="/#services"
              className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0A0B0F]/70 transition-colors hover:text-[#FF5A00]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Services
            </Link>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
                  {getBrandLabel(lang)} · {STUDIO_INFO.city[lang]}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0A0B0F]">
                  {service.headline[lang]}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0A0B0F]/80">
                  {service.lead[lang]}
                </p>

                {service.complianceNote && (
                  <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-black/15 bg-white/85 p-4 text-xs leading-relaxed text-[#0A0B0F]/85">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A00]" />
                    <p>{service.complianceNote[lang]}</p>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF5A00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0A0B0F] hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                  <Link
                    href={`/?service=${slug}#contact`}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0A0B0F] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F6F0E6] hover:bg-[#1E222E]"
                  >
                    Request Quotation
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-2 border-[#0A0B0F] bg-[#0A0B0F] shadow-[0_32px_64px_-22px_rgba(0,0,0,0.45)]">
                  {service.visualType === 'logo-specimen' ? (
                    <LogoSpecimenVisual lang={lang} />
                  ) : service.visualType === 'canvas-specimen' ? (
                    <CanvasSpecimenVisual lang={lang} />
                  ) : (
                    service.heroImage && (
                      <Image
                        src={service.heroImage}
                        alt={service.heroAlt || service.headline[lang]}
                        fill
                        priority
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Design Variations & Customisation */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-2xl font-bold text-[#F6F0E6] sm:text-3xl">
              Design Variations
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {service.variations.map((v, idx) => (
                <div
                  key={v.name.en}
                  className="rounded-2xl border border-white/12 bg-[#11131A] p-6"
                >
                  <span className="font-mono text-xs font-bold text-[#FF5A00] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#F6F0E6]">
                    {v.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C9C4BA]">
                    {v.detail[lang]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 rounded-3xl border border-white/12 bg-[#101218] p-6 sm:p-8 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-xl font-bold text-[#F6F0E6]">
                  Customisation Possibilities
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#C9C4BA]">
                  {service.customisationOptions.map((opt) => (
                    <li key={opt.en} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A00]" />
                      <span>{opt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <h2 className="font-display text-xl font-bold text-[#F6F0E6]">
                  Materials &amp; Confirmation
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C9C4BA]">
                  {service.confirmedMaterialsNote[lang]}
                </p>
                <div className="mt-6">
                  <Link
                    href="/studio"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#D4B475] hover:text-[#FF5A00]"
                  >
                    Try Interactive 3D Design Studio
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Gallery (only authentic photos) */}
        {service.galleryImages.length > 0 && (
          <section className="border-t border-white/10 py-16">
            <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
              <h2 className="font-display text-2xl font-bold text-[#F6F0E6] sm:text-3xl">
                Reference Gallery
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {service.galleryImages.map((g) => (
                  <figure
                    key={g.alt}
                    className="overflow-hidden rounded-2xl border border-white/12 bg-[#11131A]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={g.image}
                        alt={g.alt}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-2 p-4 text-xs text-[#C9C4BA]">
                      <span>{g.caption[lang]}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D4B475]">
                        {g.isConcept ? 'Concept' : 'Studio Visual'}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        <section className="border-t border-white/10 py-16">
          <div className="mx-auto max-w-[920px] px-5 sm:px-8">
            <h2 className="font-display text-2xl font-bold text-[#F6F0E6] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q.en}
                    className="rounded-2xl border border-white/12 bg-[#11131A]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#F6F0E6]"
                    >
                      <span>{faq.q[lang]}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#FF5A00] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-[#C9C4BA]">
                        {faq.a[lang]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="border-t border-white/10 py-14">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#D4B475]">
              Explore Other Services
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SERVICE_SLUGS.filter((s) => s !== slug).map((other) => (
                <Link
                  key={other}
                  href={`/services/${other}`}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/15 bg-[#12141B] px-4 py-2 text-xs font-semibold text-[#F6F0E6] hover:border-[#FF5A00] hover:text-[#FF5A00]"
                >
                  {SERVICE_DETAILS[other].headline[lang]}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
