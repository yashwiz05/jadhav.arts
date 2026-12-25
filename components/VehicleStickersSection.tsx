'use client';

import { useState, useRef, type ChangeEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/business-config';
import {
  VEHICLE_STICKER_FILTERS,
  VEHICLE_STICKER_ITEMS,
  type VehicleStickerCategory,
} from '@/lib/service-details';
import { buildWhatsAppHref, type Lang, type ServiceId } from '@/lib/studio-data';

interface VehicleStickersSectionProps {
  lang: Lang;
  onRequestQuoteWithRef: (
    serviceId: ServiceId,
    summary: string,
    file?: File | null
  ) => void;
}

export default function VehicleStickersSection({
  lang,
  onRequestQuoteWithRef,
}: VehicleStickersSectionProps) {
  const [activeFilter, setActiveFilter] = useState<VehicleStickerCategory['id']>('all');
  const [refFile, setRefFile] = useState<File | null>(null);
  const [refPreview, setRefPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState('');
  const [stickerNote, setStickerNote] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const items =
    activeFilter === 'all'
      ? VEHICLE_STICKER_ITEMS
      : VEHICLE_STICKER_ITEMS.filter((i) => i.category === activeFilter);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      !(BUSINESS_CONFIG.uploadLimits.acceptedMimeTypes as readonly string[]).includes(
        file.type
      )
    ) {
      setFileError(
        `Please choose a valid image or PDF file (${BUSINESS_CONFIG.uploadLimits.acceptedExtensions}).`
      );
      return;
    }
    if (file.size > BUSINESS_CONFIG.uploadLimits.maxBytes) {
      setFileError(
        `File must be smaller than ${BUSINESS_CONFIG.uploadLimits.maxSizeLabel}.`
      );
      return;
    }
    setFileError('');
    setRefFile(file);
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setRefPreview((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
    } else {
      setRefPreview(null);
    }
  };

  const clearFile = () => {
    setRefFile(null);
    setRefPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    if (inputRef.current) inputRef.current.value = '';
    setFileError('');
  };

  const customMessage = [
    lang === 'en'
      ? 'Hello Jadhav Arts (Vita), I want to enquire about custom Bike/Car Radium Stickers:'
      : lang === 'hi'
        ? 'नमस्कार जाधव आर्ट्स (विटा), मुझे बाइक/कार रेडियम स्टिकर बनवाने हैं:'
        : 'नमस्कार जाधव आर्ट्स (विटा), मला बाईक/कार रेडियम स्टिकर्सबद्दल चौकशी करायची आहे:',
    stickerNote.trim() ? `• Design Notes: ${stickerNote.trim()}` : null,
    refFile ? `• Reference File: ${refFile.name} (I will attach it in WhatsApp)` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section
      id="vehicle-stickers"
      className="relative border-t border-black/10 bg-[#EFEFEB] py-20 text-[#0A0B0F] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
              {lang === 'en'
                ? 'Bike & Car Radium Graphics'
                : lang === 'hi'
                  ? 'बाइक व कार रेडियम ग्राफिक्स'
                  : 'बाईक व कार रेडियम ग्राफिक्स'}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.9vw,3.3rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0A0B0F]">
              {lang === 'en'
                ? 'Custom-cut decals, racing stripes & reflective radium.'
                : lang === 'hi'
                  ? 'कस्टम स्टिकर्स, रेसिंग स्ट्राइप्स व रिफ्लेक्टिव रेडियम।'
                  : 'कस्टम स्टिकर्स, रेसिंग स्ट्राईप्स व रिफ्लेक्टिव्ह रेडियम.'}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#0A0B0F]/75 lg:text-right">
              {lang === 'en'
                ? 'Personalised vehicle graphics crafted in English, Hindi, or Marathi. Note: illustrative typography cards indicate available cutting styles alongside our workshop photograph.'
                : lang === 'hi'
                  ? 'इंग्लिश, हिंदी या मराठी में कस्टम वाहन ग्राफिक्स। वास्तविक फोटो व कटिंग स्टाइल कॉन्सेप्ट स्पष्ट रूप से चिह्नित हैं।'
                  : 'इंग्लिश, हिंदी किंवा मराठीत कस्टम वाहन ग्राफिक्स. प्रत्यक्ष फोटो व कॉन्सेप्ट स्टाइल स्पष्टपणे दाखवले आहेत.'}
            </p>
            <Link
              href="/services/plastic-radium"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FF5A00] hover:underline"
            >
              View Full Sticker Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter vehicle sticker categories"
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-black/10 pb-5"
        >
          {VEHICLE_STICKER_FILTERS.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0A0B0F] text-[#F6F0E6]'
                    : 'border border-black/15 bg-white/80 text-[#0A0B0F]/80 hover:border-[#FF5A00] hover:text-[#0A0B0F]'
                }`}
              >
                {f.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-black/12 bg-white shadow-[0_14px_32px_-20px_rgba(0,0,0,0.22)]"
              >
                {item.kind === 'photo' && item.image ? (
                  <div className="relative aspect-[16/10] w-full bg-[#0A0B0F]">
                    <Image
                      src={item.image}
                      alt={item.alt || item.title[lang]}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="drafting-grid-dark relative flex aspect-[16/10] w-full flex-col items-center justify-center px-6 text-center text-[#F6F0E6]">
                    <span
                      className="font-display text-2xl font-extrabold tracking-[0.06em] sm:text-3xl"
                      style={{ color: item.accent || '#F6F0E6' }}
                    >
                      {item.specimenText}
                    </span>
                    <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9C4BA]">
                      {item.specimenSub}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0A0B0F]/55">
                    {item.kind === 'photo'
                      ? 'Workshop Photograph'
                      : 'Illustrative Style Concept'}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0A0B0F]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#0A0B0F]/75">
                    {item.description[lang]}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Reference Upload & Brief Bar */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-3xl border border-black/15 bg-[#0A0B0F] p-6 text-[#F6F0E6] sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
              Custom Sticker Enquiry
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#F6F0E6]">
              {lang === 'en'
                ? 'Have a bike or car design photo?'
                : lang === 'hi'
                  ? 'क्या आपके पास कोई डिज़ाइन फोटो है?'
                  : 'तुमच्याकडे काही डिझाइन फोटो आहे का?'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#C9C4BA]">
              {lang === 'en'
                ? 'Attach a reference image below to preview it and describe your vehicle model, sticker colour, or custom text. Images stay in your browser—please share the file directly in WhatsApp chat when sending.'
                : lang === 'hi'
                  ? 'रेफरेंस इमेज चुनें और अपनी गाड़ी व डिज़ाइन का विवरण लिखें। यह फाइल केवल आपके ब्राउज़र में रहती है — व्हाट्सऐप चैट में फोटो साथ भेजें।'
                  : 'रेफरन्स फोटो निवडा आणि तुमच्या गाडीचा व डिझाइनचा तपशील लिहा. व्हॉट्सॲपवर मेसेज पाठवताना फोटो सोबत जोडा.'}
            </p>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <input
              ref={inputRef}
              id="sticker-ref-upload"
              type="file"
              accept={BUSINESS_CONFIG.uploadLimits.acceptedExtensions}
              onChange={handleFileChange}
              className="hidden"
            />
            {refFile ? (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#D4B475]/50 bg-[#141720] p-3">
                <div className="flex items-center gap-3 min-w-0">
                  {refPreview && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={refPreview}
                      alt="Uploaded sticker reference preview"
                      className="h-11 w-11 shrink-0 rounded-lg object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#F6F0E6]">
                      {refFile.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#C9C4BA] tabular-nums">
                      {(refFile.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearFile}
                  aria-label="Remove reference file"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#C9C4BA] hover:border-[#FF5A00] hover:text-[#FF5A00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label
                htmlFor="sticker-ref-upload"
                className="flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/25 bg-[#12141B] px-4 py-3 text-xs font-semibold text-[#C9C4BA] transition-colors hover:border-[#FF5A00] hover:text-[#F6F0E6]"
              >
                <Upload className="h-4 w-4 text-[#FF5A00]" aria-hidden="true" />
                Upload Reference Image ({BUSINESS_CONFIG.uploadLimits.maxSizeLabel} max)
              </label>
            )}
            {fileError && (
              <p role="alert" className="text-[11px] font-medium text-[#FFB084]">
                {fileError}
              </p>
            )}

            <input
              type="text"
              value={stickerNote}
              onChange={(e) => setStickerNote(e.target.value)}
              placeholder="Vehicle model, placement, colour or name..."
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-xs text-[#F6F0E6] placeholder:text-[#C9C4BA]/45 focus:border-[#FF5A00] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-3">
            <a
              href={buildWhatsAppHref(customMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0A0B0F] hover:brightness-110 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
            <button
              type="button"
              onClick={() =>
                onRequestQuoteWithRef(
                  'plastic-radium',
                  stickerNote.trim()
                    ? `Custom Vehicle Sticker: ${stickerNote.trim()}`
                    : 'Custom Bike/Car Radium Sticker enquiry.',
                  refFile
                )
              }
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-[#F6F0E6] hover:border-[#FF5A00] hover:text-[#FF5A00] whitespace-nowrap"
            >
              Add to Quote Wizard
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
