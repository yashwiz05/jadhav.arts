'use client';

import { useState, type FormEvent } from 'react';
import { Phone, MessageCircle, MapPin, Send, Check } from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppHref } from '@/lib/studio-data';
import { useLanguage } from '@/components/LanguageProvider';
import Tilt3DCard from '@/components/Tilt3DCard';

export default function AboutAndContact() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [productIndex, setProductIndex] = useState(0);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const selectedProduct =
    t.contact.products[productIndex] ?? t.contact.products[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');
    const trimmedNotes = notes.trim();

    if (trimmedName.length < 2) {
      setError(t.contact.errors.name);
      return;
    }
    if (digits.length < 10) {
      setError(t.contact.errors.phone);
      return;
    }
    if (trimmedNotes.length < 4) {
      setError(t.contact.errors.notes);
      return;
    }

    const compiled = t.contact.compiledMessage(
      trimmedName,
      phone.trim(),
      selectedProduct,
      trimmedNotes
    );
    setSubmittedMessage(compiled);
  };

  return (
    <>
      {/* SECTION 09 — ABOUT */}
      <section
        id="about"
        className="bg-[#0E1016] border-b border-[#D4B475]/25 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
              {t.about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] text-balance">
              {t.about.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#C9C4BA] leading-relaxed max-w-2xl">
              {t.about.description}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3 border-t lg:border-t-0 lg:border-l border-[#D4B475]/30 pt-6 lg:pt-0 lg:pl-8">
            <Tilt3DCard intensity={8} className="rounded-xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] transition-colors rounded-xl p-3.5 plinth-3d h-full">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#F6F0E6] tabular-nums block">
                  {STUDIO_INFO.rating}
                </span>
                <span className="text-xs text-[#C9C4BA] mt-0.5 block">
                  {t.about.statRating}
                </span>
              </div>
            </Tilt3DCard>
            <Tilt3DCard intensity={8} className="rounded-xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#F97316] transition-colors rounded-xl p-3.5 plinth-3d h-full">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#F6F0E6] tabular-nums block">
                  10+
                </span>
                <span className="text-xs text-[#C9C4BA] mt-0.5 block">
                  {t.about.statReviews}
                </span>
              </div>
            </Tilt3DCard>
            <Tilt3DCard intensity={8} className="rounded-xl">
              <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] transition-colors rounded-xl p-3.5 plinth-3d h-full">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#F6F0E6] tabular-nums block">
                  {t.about.statLocationValue}
                </span>
                <span className="text-xs text-[#C9C4BA] mt-0.5 block">
                  {t.about.statLocationLabel}
                </span>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* SECTION 10 — CONTACT */}
      <section id="contact" className="bg-[#0A0B0F] py-12 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#D4B475]">
              {t.contact.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F6F0E6] mt-1.5 text-balance">
              {t.contact.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Address Card + Direct Action Buttons */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <Tilt3DCard intensity={5} className="rounded-2xl">
                <div className="bg-[#14161C] border border-[#D4B475]/25 hover:border-[#D4B475] transition-colors rounded-2xl p-5 flex flex-col gap-2 plinth-3d">
                  <h3 className="font-sans text-lg font-semibold text-[#F6F0E6]">
                    {t.brandDisplay}
                  </h3>
                  <p className="text-sm text-[#C9C4BA] leading-relaxed">
                    {t.contact.address}
                  </p>
                  <p className="text-sm font-medium text-[#D4B475] pt-1">
                    {t.contact.hours}
                  </p>
                </div>
              </Tilt3DCard>

              <div className="flex flex-col gap-2.5">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 min-h-[48px] rounded-full bg-[#181A20] hover:border-[#D4B475] hover:text-[#D4B475] text-[#F6F0E6] text-sm font-semibold border border-[#D4B475]/35 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
                >
                  <Phone className="w-4 h-4 text-[#D4B475]" aria-hidden="true" />
                  <span>{t.contact.callNow}</span>
                </a>
                <a
                  href={buildWhatsAppHref(t.contact.whatsappGeneralMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(249,115,22,0.5)] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.whatsappNow}</span>
                </a>
                <a
                  href={STUDIO_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 min-h-[48px] rounded-full border border-[#D4B475]/35 hover:border-[#F97316] hover:text-[#D4B475] bg-[#14161C] text-[#F6F0E6] text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B475]"
                >
                  <MapPin className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                  <span>{t.contact.getDirections}</span>
                </a>
              </div>
            </div>

            {/* Quick Print Enquiry Form */}
            <div className="lg:col-span-7 bg-[#14161C] border border-[#D4B475]/25 rounded-2xl p-5 sm:p-6 plinth-3d">
              <h3 className="font-sans text-lg font-semibold text-[#F6F0E6]">
                {t.contact.formTitle}
              </h3>
              <p className="text-sm text-[#C9C4BA] mt-1">
                {t.contact.formSubtitle}
              </p>

              {submittedMessage ? (
                <div className="mt-5 p-5 rounded-xl bg-[#181A20] border border-[#D4B475]/35 flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#D4B475] text-[#0A0B0F] shrink-0">
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F6F0E6]">
                        {t.contact.readyTitle}
                      </p>
                      <p className="text-sm text-[#C9C4BA] mt-1 leading-relaxed">
                        {submittedMessage}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppHref(submittedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] text-sm font-semibold ring-1 ring-[#D4B475]/45 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.contact.sendViaWhatsapp}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMessage(null);
                        setName('');
                        setPhone('');
                        setNotes('');
                      }}
                      className="px-4 py-2.5 min-h-[44px] rounded-full border border-[#D4B475]/40 bg-[#14161C] text-xs font-semibold text-[#F6F0E6] hover:border-[#F97316] hover:text-[#D4B475] transition-colors"
                    >
                      {t.contact.newEnquiry}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-name"
                        className="text-xs font-semibold text-[#F6F0E6]"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#181A20] border border-[#D4B475]/30 focus:border-[#F97316] focus:outline-none text-sm text-[#F6F0E6] placeholder:text-[#7E7A72]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-phone"
                        className="text-xs font-semibold text-[#F6F0E6]"
                      >
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#181A20] border border-[#D4B475]/30 focus:border-[#F97316] focus:outline-none text-sm text-[#F6F0E6] placeholder:text-[#7E7A72]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-product"
                      className="text-xs font-semibold text-[#F6F0E6]"
                    >
                      {t.contact.productLabel}
                    </label>
                    <select
                      id="enquiry-product"
                      value={productIndex}
                      onChange={(e) => setProductIndex(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#181A20] border border-[#D4B475]/30 focus:border-[#F97316] focus:outline-none text-sm text-[#F6F0E6]"
                    >
                      {t.contact.products.map((item, idx) => (
                        <option key={idx} value={idx}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-notes"
                      className="text-xs font-semibold text-[#F6F0E6]"
                    >
                      {t.contact.notesLabel}
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.contact.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#181A20] border border-[#D4B475]/30 focus:border-[#F97316] focus:outline-none text-sm text-[#F6F0E6] placeholder:text-[#7E7A72]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-[#FCA5A5] bg-[#2B1418] border border-[#F87171]/40 rounded-lg px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-6 min-h-[48px] rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#0A0B0F] ring-1 ring-[#D4B475]/45 hover:ring-[#D4B475] text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(249,115,22,0.5)] transition-all duration-150 sm:w-fit whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F0E6]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{t.contact.submitButton}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
