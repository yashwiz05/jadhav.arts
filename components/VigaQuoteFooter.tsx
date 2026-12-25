'use client';

import { useState, useEffect, useMemo, useRef, type ChangeEvent } from 'react';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ExternalLink,
  Upload,
  X,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/business-config';
import {
  EDITORIAL_COPY,
  SERVICE_OFFERINGS,
  STUDIO_INFO,
  UI_COPY,
  buildWhatsAppHref,
  getBrandLabel,
  type Lang,
  type ServiceId,
} from '@/lib/studio-data';

interface VigaQuoteFooterProps {
  lang: Lang;
  selectedServiceId: ServiceId;
  notes: string;
  attachment: File | null;
  onAttachmentChange: (file: File | null) => void;
  onServiceChange: (serviceId: ServiceId) => void;
  onNotesChange: (value: string) => void;
}

const TOTAL_STEPS = 6;

const SCRIPT_OPTIONS = ['English', 'Hindi (हिंदी)', 'Marathi (मराठी)', 'Bilingual'];
const FINISH_OPTIONS = [
  'Matte Black / Dark',
  'Warm Cream / Ivory',
  'Metallic Gold / Brass',
  'Signal Orange Accent',
  'Reflective Radium',
  'Custom (confirm at shop)',
];
const LIGHTING_OPTIONS = ['Backlit LED (Warm)', 'Backlit LED (White)', 'Front-Lit / Non-Lit', 'Not Applicable'];

export default function VigaQuoteFooter({
  lang,
  selectedServiceId,
  notes,
  attachment,
  onAttachmentChange,
  onServiceChange,
  onNotesChange,
}: VigaQuoteFooterProps) {
  const [step, setStep] = useState(1);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [scriptChoice, setScriptChoice] = useState('English');
  const [finishChoice, setFinishChoice] = useState('Custom (confirm at shop)');
  const [lightChoice, setLightChoice] = useState('Backlit LED (Warm)');
  const [attachError, setAttachError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [stepError, setStepError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverResult, setServerResult] = useState<{
    stored: boolean;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const attachPreview = useMemo(() => {
    if (!attachment || !attachment.type.startsWith('image/')) return null;
    return URL.createObjectURL(attachment);
  }, [attachment]);

  useEffect(() => {
    if (!attachPreview) return;
    return () => {
      URL.revokeObjectURL(attachPreview);
    };
  }, [attachPreview]);

  const year = new Date().getFullYear();
  const activeService =
    SERVICE_OFFERINGS.find((s) => s.id === selectedServiceId) ??
    SERVICE_OFFERINGS[0];

  const optionsSummary = `Script: ${scriptChoice} · Finish: ${finishChoice} · Lighting: ${lightChoice}`;

  const formattedMessage =
    lang === 'en'
      ? [
          `Hello Jadhav Arts (Vita), I would like a quotation for:`,
          `• Service: ${activeService.title.en}`,
          size.trim() ? `• Dimensions / Vehicle: ${size.trim()}` : null,
          quantity.trim() ? `• Quantity: ${quantity.trim()}` : null,
          `• Preferences: ${optionsSummary}`,
          attachment
            ? `• Reference File: ${attachment.name} (will share in WhatsApp chat)`
            : null,
          name.trim() ? `• Name: ${name.trim()}` : null,
          phone.trim() ? `• Phone: ${phone.trim()}` : null,
          notes.trim() ? `• Requirements: ${notes.trim()}` : null,
        ]
          .filter(Boolean)
          .join('\n')
      : lang === 'hi'
        ? [
            `नमस्कार जाधव आर्ट्स (विटा), मुझे इस काम के लिए कोटेशन चाहिए:`,
            `• सेवा: ${activeService.title.hi}`,
            size.trim() ? `• साइज़ / वाहन: ${size.trim()}` : null,
            quantity.trim() ? `• संख्या: ${quantity.trim()}` : null,
            `• विकल्प: ${optionsSummary}`,
            attachment
              ? `• रेफरेंस फाइल: ${attachment.name} (व्हाट्सऐप चैट में संलग्न करूँगा)`
              : null,
            name.trim() ? `• नाम: ${name.trim()}` : null,
            phone.trim() ? `• मोबाइल: ${phone.trim()}` : null,
            notes.trim() ? `• विवरण: ${notes.trim()}` : null,
          ]
            .filter(Boolean)
            .join('\n')
        : [
            `नमस्कार जाधव आर्ट्स (विटा), मला खालील कामासाठी कोटेशन हवे आहे:`,
            `• सेवा: ${activeService.title.mr}`,
            size.trim() ? `• साईज / वाहन: ${size.trim()}` : null,
            quantity.trim() ? `• संख्या: ${quantity.trim()}` : null,
            `• पर्याय: ${optionsSummary}`,
            attachment
              ? `• रेफरन्स फाईल: ${attachment.name} (व्हॉट्सॲपवर पाठवेन)`
              : null,
            name.trim() ? `• नाव: ${name.trim()}` : null,
            phone.trim() ? `• मोबाईल: ${phone.trim()}` : null,
            notes.trim() ? `• तपशील: ${notes.trim()}` : null,
          ]
            .filter(Boolean)
            .join('\n');

  const whatsappHref = buildWhatsAppHref(formattedMessage);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      !(BUSINESS_CONFIG.uploadLimits.acceptedMimeTypes as readonly string[]).includes(
        file.type
      )
    ) {
      setAttachError(
        `Unsupported file format. Please upload ${BUSINESS_CONFIG.uploadLimits.acceptedExtensions}.`
      );
      return;
    }
    if (file.size > BUSINESS_CONFIG.uploadLimits.maxBytes) {
      setAttachError(
        `File exceeds ${BUSINESS_CONFIG.uploadLimits.maxSizeLabel} limit.`
      );
      return;
    }
    setAttachError('');
    onAttachmentChange(file);
  };

  const removeFile = () => {
    onAttachmentChange(null);
    if (fileRef.current) fileRef.current.value = '';
    setAttachError('');
  };

  const goNext = () => {
    setStepError('');
    if (step === 5) {
      if (!name.trim() || name.trim().length < 2) {
        setStepError(UI_COPY.quoteSection.nameError[lang]);
        return;
      }
      const cleanPhone = phone.replace(/[^\d+]/g, '');
      if (cleanPhone.length < 10) {
        setStepError(UI_COPY.quoteSection.phoneError[lang]);
        return;
      }
    }
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const goPrev = () => {
    setStepError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmitValidation = async () => {
    setSubmitting(true);
    setStepError('');
    setServerResult(null);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: selectedServiceId,
          serviceTitle: activeService.title.en,
          dimensions: size,
          quantity,
          options: optionsSummary,
          customerName: name,
          phone,
          notes,
          attachmentMeta: attachment
            ? {
                name: attachment.name,
                size: attachment.size,
                type: attachment.type,
              }
            : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStepError(data?.error || 'Could not validate request. Please check your details.');
      } else {
        setServerResult({
          stored: Boolean(data.stored),
          message: String(data.message ?? ''),
        });
      }
    } catch {
      setStepError('Network issue checking form. You can still send your enquiry directly via WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const stepLabels = [
    'Service',
    'Specs',
    'Options',
    'Upload',
    'Details',
    'Review',
  ];

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden bg-[#FF5A00] py-20 text-[#0A0B0F] sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-3 opacity-85"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, #0A0B0F, #0A0B0F 12px, #FF5A00 12px, #FF5A00 24px)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0A0B0F]/80">
                {UI_COPY.quoteSection.kicker[lang]}
              </p>
              <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0A0B0F]">
                {EDITORIAL_COPY.finaleLine1[lang]}{' '}
                <span className="text-[#F6F0E6]">
                  {EDITORIAL_COPY.finaleAccent[lang]}
                </span>{' '}
                {EDITORIAL_COPY.finaleLine2[lang]}
              </h2>

              <p className="mt-5 max-w-md text-sm font-medium leading-relaxed text-[#0A0B0F]/85 sm:text-base">
                {UI_COPY.quoteSection.subhead[lang]}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0A0B0F] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F6F0E6] shadow-lg hover:scale-[1.02]"
                >
                  <Phone className="h-4 w-4 text-[#FF5A00]" aria-hidden="true" />
                  {STUDIO_INFO.phoneDisplay}
                </a>
                <a
                  href={STUDIO_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-[#0A0B0F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0A0B0F] hover:bg-[#0A0B0F] hover:text-[#F6F0E6]"
                >
                  {UI_COPY.quoteSection.directionsBtn[lang]}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 space-y-2 border-t border-black/20 pt-6 text-xs font-medium text-[#0A0B0F]/85">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {STUDIO_INFO.address[lang]}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {STUDIO_INFO.hours[lang]}
                </p>
              </div>
            </div>

            {/* Right Multi-Step Quotation Wizard */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-black/40 bg-[#0A0B0F] p-6 text-[#F6F0E6] shadow-[0_32px_72px_-20px_rgba(0,0,0,0.65)] sm:p-8">
                {/* Step Indicator */}
                <div className="mb-6 border-b border-white/10 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-[#F6F0E6]">
                      Request a Quotation
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A00] tabular-nums">
                      Step {step} / {TOTAL_STEPS}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-6 gap-1.5">
                    {stepLabels.map((lbl, idx) => {
                      const sNum = idx + 1;
                      const active = sNum === step;
                      const done = sNum < step;
                      return (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() => {
                            if (sNum <= step || sNum <= 4) {
                              setStepError('');
                              setStep(sNum);
                            }
                          }}
                          className="group text-left focus-visible:outline-none"
                        >
                          <div
                            className={`h-1.5 w-full rounded-full transition-colors ${
                              active
                                ? 'bg-[#FF5A00]'
                                : done
                                  ? 'bg-[#D4B475]'
                                  : 'bg-white/15'
                            }`}
                          />
                          <span
                            className={`mt-1.5 hidden text-[10px] font-semibold uppercase tracking-[0.08em] sm:block ${
                              active ? 'text-[#FF5A00]' : 'text-[#C9C4BA]/65'
                            }`}
                          >
                            {lbl}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step Bodies */}
                <div className="min-h-[240px]">
                  {step === 1 && (
                    <div>
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                        Step 1 · Select a Service
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {SERVICE_OFFERINGS.map((service) => {
                          const selected = service.id === selectedServiceId;
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => {
                                onServiceChange(service.id);
                                setServerResult(null);
                              }}
                              aria-pressed={selected}
                              className={`flex min-h-[56px] flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-colors ${
                                selected
                                  ? 'border-[#FF5A00] bg-[#FF5A00]/15 text-[#F6F0E6]'
                                  : 'border-white/12 bg-[#12141B] text-[#C9C4BA] hover:border-white/30'
                              }`}
                            >
                              <span className="font-mono text-[10px] font-bold text-[#FF5A00] tabular-nums">
                                {service.index}
                              </span>
                              <span className="mt-0.5 text-sm font-bold text-[#F6F0E6]">
                                {service.title[lang]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                        Step 2 · Product Specifications
                      </p>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="wiz-size"
                            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C9C4BA]"
                          >
                            {UI_COPY.quoteSection.sizeField[lang]}
                          </label>
                          <input
                            id="wiz-size"
                            type="text"
                            value={size}
                            onChange={(e) => setSize(e.target.value)}
                            placeholder={UI_COPY.quoteSection.sizePlaceholder[lang]}
                            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] placeholder:text-[#C9C4BA]/45 focus:border-[#FF5A00] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="wiz-qty"
                            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C9C4BA]"
                          >
                            {UI_COPY.quoteSection.qtyField[lang]}
                          </label>
                          <input
                            id="wiz-qty"
                            type="text"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder="1"
                            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] tabular-nums focus:border-[#FF5A00] focus:outline-none"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-[#C9C4BA]/80">
                        Selected service:{' '}
                        <strong className="text-[#F6F0E6]">
                          {activeService.title[lang]}
                        </strong>
                        . Leave dimensions blank if you need guidance from our studio.
                      </p>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                        Step 3 · Preferences &amp; Options
                      </p>
                      <div>
                        <label
                          htmlFor="wiz-script"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#C9C4BA]"
                        >
                          Language / Script
                        </label>
                        <select
                          id="wiz-script"
                          value={scriptChoice}
                          onChange={(e) => setScriptChoice(e.target.value)}
                          className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] focus:border-[#FF5A00] focus:outline-none"
                        >
                          {SCRIPT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#0A0B0F]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="wiz-finish"
                            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#C9C4BA]"
                          >
                            Preferred Finish
                          </label>
                          <select
                            id="wiz-finish"
                            value={finishChoice}
                            onChange={(e) => setFinishChoice(e.target.value)}
                            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] focus:border-[#FF5A00] focus:outline-none"
                          >
                            {FINISH_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0A0B0F]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="wiz-light"
                            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#C9C4BA]"
                          >
                            Lighting Preference
                          </label>
                          <select
                            id="wiz-light"
                            value={lightChoice}
                            onChange={(e) => setLightChoice(e.target.value)}
                            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] focus:border-[#FF5A00] focus:outline-none"
                          >
                            {LIGHTING_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0A0B0F]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#C9C4BA]/75">
                        Final material availability, dimensions, and specifications are confirmed by our workshop before fabrication.
                      </p>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                        Step 4 · Upload Reference Photo, Logo or Design (Optional)
                      </p>
                      <input
                        ref={fileRef}
                        id="wiz-file"
                        type="file"
                        accept={BUSINESS_CONFIG.uploadLimits.acceptedExtensions}
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      {attachment ? (
                        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4B475]/50 bg-[#141720] p-4">
                          <div className="flex items-center gap-3 min-w-0">
                            {attachPreview && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={attachPreview}
                                alt="Reference upload preview"
                                className="h-14 w-14 shrink-0 rounded-xl object-cover"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#F6F0E6]">
                                {attachment.name}
                              </p>
                              <p className="font-mono text-xs text-[#C9C4BA] tabular-nums">
                                {(attachment.size / 1024).toFixed(0)} KB
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={removeFile}
                            aria-label="Remove uploaded file"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#C9C4BA] hover:border-[#FF5A00] hover:text-[#FF5A00]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label
                          htmlFor="wiz-file"
                          className="flex min-h-[120px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/25 bg-[#12141B] p-6 text-center text-xs text-[#C9C4BA] transition-colors hover:border-[#FF5A00] hover:text-[#F6F0E6]"
                        >
                          <Upload className="h-6 w-6 text-[#FF5A00]" aria-hidden="true" />
                          <span className="font-semibold">
                            Tap to select a reference image or PDF
                          </span>
                          <span className="text-[11px] text-[#C9C4BA]/70">
                            Accepted: {BUSINESS_CONFIG.uploadLimits.acceptedExtensions} · Max{' '}
                            {BUSINESS_CONFIG.uploadLimits.maxSizeLabel}
                          </span>
                        </label>
                      )}
                      {attachError && (
                        <p role="alert" className="text-xs font-medium text-[#FFB084]">
                          {attachError}
                        </p>
                      )}
                      <p className="text-[11px] text-[#C9C4BA]/75">
                        Privacy note: Selected files stay in your browser preview. Please attach the file directly when sending your WhatsApp message so our team receives full resolution.
                      </p>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                        Step 5 · Customer Details &amp; Notes
                      </p>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="wiz-name"
                            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C9C4BA]"
                          >
                            {UI_COPY.quoteSection.nameField[lang]} *
                          </label>
                          <input
                            id="wiz-name"
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              setStepError('');
                            }}
                            placeholder={UI_COPY.quoteSection.namePlaceholder[lang]}
                            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] placeholder:text-[#C9C4BA]/45 focus:border-[#FF5A00] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="wiz-phone"
                            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C9C4BA]"
                          >
                            {UI_COPY.quoteSection.phoneField[lang]} *
                          </label>
                          <input
                            id="wiz-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setStepError('');
                            }}
                            placeholder="+91 98XXX XXXXX"
                            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12141B] px-4 py-2 text-sm text-[#F6F0E6] tabular-nums focus:border-[#FF5A00] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="wiz-notes"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C9C4BA]"
                        >
                          {UI_COPY.quoteSection.notesField[lang]}
                        </label>
                        <textarea
                          id="wiz-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => onNotesChange(e.target.value)}
                          placeholder={UI_COPY.quoteSection.notesPlaceholder[lang]}
                          className="w-full resize-none rounded-xl border border-white/15 bg-[#12141B] px-4 py-2.5 text-sm text-[#F6F0E6] placeholder:text-[#C9C4BA]/45 focus:border-[#FF5A00] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {step === 6 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B475]">
                          Step 6 · Review &amp; Send Enquiry
                        </p>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#C9C4BA] hover:border-[#FF5A00] hover:text-[#F6F0E6]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#D4B475]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy Summary
                            </>
                          )}
                        </button>
                      </div>

                      <div className="rounded-xl border border-white/12 bg-[#12141B] p-4">
                        <p className="whitespace-pre-line text-xs leading-relaxed text-[#F6F0E6]/90">
                          {formattedMessage}
                        </p>
                      </div>

                      <p className="text-[11px] leading-relaxed text-[#C9C4BA]/80">
                        Final quotations are provided directly by Jadhav Arts after reviewing exact dimensions, materials, and design proofs. No automated or estimated prices are fabricated here.
                      </p>

                      {serverResult && (
                        <div
                          role="status"
                          className="flex items-start gap-2.5 rounded-xl border border-[#D4B475]/45 bg-[#D4B475]/10 p-3.5 text-xs text-[#F6F0E6]"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B475]" />
                          <p>{serverResult.message}</p>
                        </div>
                      )}

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-5 py-3 text-sm font-bold text-[#0A0B0F] hover:brightness-110"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          {UI_COPY.quoteSection.sendWaBtn[lang]}
                        </a>
                        <button
                          type="button"
                          onClick={handleSubmitValidation}
                          disabled={submitting}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#F6F0E6] hover:border-[#FF5A00] hover:text-[#FF5A00] disabled:opacity-60"
                        >
                          {submitting && (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          )}
                          Validate Request
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {stepError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-[#FF5A00]/60 bg-[#FF5A00]/15 px-4 py-2.5 text-xs font-medium text-[#FFB084]"
                  >
                    {stepError}
                  </p>
                )}

                {/* Navigation Controls */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={step === 1}
                    className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-[#F6F0E6] disabled:opacity-35 hover:border-[#FF5A00]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>
                  {step < TOTAL_STEPS && (
                    <button
                      type="button"
                      onClick={goNext}
                      className="inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[#F6F0E6] px-5 py-2 text-xs font-bold text-[#0A0B0F] hover:bg-[#FF5A00]"
                    >
                      Continue
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A0B0F] py-14 text-[#C9C4BA]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 rounded-sm bg-[#FF5A00]"
                />
                <span className="font-display text-2xl font-extrabold tracking-tight text-[#F6F0E6]">
                  {getBrandLabel(lang)}
                </span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#C9C4BA]/80">
                {UI_COPY.footer.tagline[lang]}
              </p>
              <p className="mt-4 font-mono text-xs text-[#D4B475]">
                {STUDIO_INFO.phoneDisplay}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F6F0E6]">
                {UI_COPY.footer.servicesHeading[lang]}
              </p>
              <ul className="space-y-2 text-xs">
                {SERVICE_OFFERINGS.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services/${s.id}`}
                      className="transition-colors hover:text-[#FF5A00]"
                    >
                      {s.title[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F6F0E6]">
                {UI_COPY.footer.linksHeading[lang]}
              </p>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/studio" className="hover:text-[#FF5A00]">
                    3D Design Studio
                  </Link>
                </li>
                <li>
                  <Link href="/#vehicle-stickers" className="hover:text-[#FF5A00]">
                    Bike &amp; Car Stickers
                  </Link>
                </li>
                <li>
                  <Link href="/#gallery" className="hover:text-[#FF5A00]">
                    {UI_COPY.nav.gallery[lang]}
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-[#FF5A00]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-[#FF5A00]">
                    {UI_COPY.nav.contact[lang]}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#C9C4BA]/75 sm:flex-row sm:items-center">
            <p>
              © {year} {getBrandLabel(lang)} · {STUDIO_INFO.city[lang]}.{' '}
              {UI_COPY.footer.rights[lang]}
            </p>
            <p className="text-[11px]">{STUDIO_INFO.address[lang]}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
