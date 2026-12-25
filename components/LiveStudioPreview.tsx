'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  MessageCircle,
  Power,
  ArrowUpRight,
  RotateCcw,
  Download,
  Box,
} from 'lucide-react';
import {
  buildWhatsAppHref,
  type Lang,
  type ServiceId,
} from '@/lib/studio-data';

const ThreeBoardViewport = dynamic(
  () => import('@/components/ThreeBoardViewport'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#0A0B0F] text-xs font-mono uppercase tracking-[0.16em] text-[#C9C4BA] sm:h-[400px]">
        Loading 3D Studio...
      </div>
    ),
  }
);

interface LiveStudioPreviewProps {
  lang: Lang;
  onSendToQuote: (serviceId: ServiceId, customSummary: string) => void;
  standalonePage?: boolean;
}

type FormatId =
  | 'shop-led'
  | 'nameplate'
  | 'vehicle-plate'
  | 'canvas-frame'
  | 'radium-decal';

type FinishId = 'obsidian-brass' | 'ember-dark' | 'ivory-gold' | 'forest-gold';
type GlowId = 'ember' | 'warm' | 'white';
type FontId = 'outfit' | 'jakarta' | 'mono' | 'serif';

const COPY = {
  kicker: {
    en: '3D Design Studio',
    hi: '3D डिज़ाइन स्टूडियो',
    mr: '3D डिझाइन स्टुडिओ',
  },
  heading: {
    en: 'Preview your custom signage in 3D.',
    hi: 'अपना डिज़ाइन यहीं 3D में देखें।',
    mr: 'तुमचे डिझाइन इथेच 3D मध्ये पहा.',
  },
  subhead: {
    en: 'Choose a product, enter your text, adjust fonts, colours, finishes, lighting, and dimensions. Drag directly on the 3D model to inspect angles.',
    hi: 'प्रोडक्ट चुनें, अपना टेक्स्ट लिखें, फॉन्ट, रंग, फिनिश, लाइटिंग और साइज़ बदलें। कोण देखने के लिए 3D मॉडल को ड्रैग करके घुमाएं।',
    mr: 'प्रोडक्ट निवडा, मजकूर टाका, फॉन्ट, रंग, फिनिश, लाईटिंग आणि साईज बदला. अँगल पाहण्यासाठी 3D मॉडेल ड्रॅग करून फिरवा.',
  },
  disclaimer: {
    en: 'Illustrative concept preview only — not a manufacturing-accurate render. Final layout proof and materials are confirmed with you before production.',
    hi: 'यह केवल अनुमानित डिज़ाइन प्रीव्यू है — उत्पादन से पहले फाइनल प्रूफ और सामग्री की पुष्टि की जाती है।',
    mr: 'हा केवळ अंदाजे डिझाइन प्रीव्ह्यू आहे — निर्मितीपूर्वी अंतिम प्रूफ व साहित्याची खात्री केली जाते.',
  },
  plateNote: {
    en: 'Vehicle number plates are supplied strictly subject to applicable vehicle registration regulations.',
    hi: 'वाहन नंबर प्लेट्स लागू पंजीकरण नियमों के अधीन बनाई जाती हैं।',
    mr: 'वाहन नंबर प्लेट्स लागू नोंदणी नियमांच्या अधीन तयार केल्या जातात.',
  },
  orderWa: {
    en: 'Enquire on WhatsApp',
    hi: 'व्हाट्सऐप पर पूछताछ करें',
    mr: 'व्हॉट्सॲपवर चौकशी करा',
  },
  sendQuote: {
    en: 'Use in Quote Wizard',
    hi: 'कोटेशन फॉर्म में भेजें',
    mr: 'कोटेशन फॉर्ममध्ये घ्या',
  },
  reset: { en: 'Reset', hi: 'रीसेट', mr: 'रीसेट' },
  download: { en: 'Download PNG', hi: 'PNG डाउनलोड', mr: 'PNG डाउनलोड' },
  dragHint: {
    en: 'Drag on the 3D preview to rotate · Or choose a view preset',
    hi: 'घुमाने के लिए 3D प्रीव्यू पर ड्रैग करें',
    mr: 'फिरवण्यासाठी 3D प्रीव्ह्यूवर ड्रॅग करा',
  },
};

const FORMATS: {
  id: FormatId;
  serviceId: ServiceId;
  label: Record<Lang, string>;
  defaultMain: Record<Lang, string>;
  defaultSub: Record<Lang, string>;
  defaultW: number;
  defaultH: number;
  unit: string;
}[] = [
  {
    id: 'shop-led',
    serviceId: 'led-signboards',
    label: { en: 'LED Shopboard', hi: 'LED दुकान बोर्ड', mr: 'LED दुकान बोर्ड' },
    defaultMain: { en: 'JADHAV ARTS', hi: 'जाधव आर्ट्स', mr: 'जाधव आर्ट्स' },
    defaultSub: {
      en: 'SIGNAGE · RADIUM · PRINTING',
      hi: 'साइनेज · रेडियम · प्रिंटिंग',
      mr: 'सायनेज · रेडियम · प्रिंटिंग',
    },
    defaultW: 10,
    defaultH: 4,
    unit: 'ft',
  },
  {
    id: 'nameplate',
    serviceId: 'nameplates-plates',
    label: { en: 'Nameplate', hi: 'नेमप्लेट', mr: 'नेमप्लेट' },
    defaultMain: { en: 'PATIL NIVAS', hi: 'पाटील निवास', mr: 'पाटील निवास' },
    defaultSub: {
      en: 'PLOT 14 · VITA, MH',
      hi: 'प्लॉट 14 · विटा',
      mr: 'प्लॉट १४ · विटा',
    },
    defaultW: 16,
    defaultH: 9,
    unit: 'in',
  },
  {
    id: 'vehicle-plate',
    serviceId: 'nameplates-plates',
    label: { en: 'Number Plate', hi: 'नंबर प्लेट', mr: 'नंबर प्लेट' },
    defaultMain: { en: 'MH 10 JA 9481', hi: 'MH 10 JA 9481', mr: 'MH 10 JA 9481' },
    defaultSub: {
      en: 'SUBJECT TO RTO RULES',
      hi: 'RTO नियमों के अधीन',
      mr: 'RTO नियमांच्या अधीन',
    },
    defaultW: 20,
    defaultH: 5,
    unit: 'in',
  },
  {
    id: 'radium-decal',
    serviceId: 'plastic-radium',
    label: { en: 'Radium Sticker', hi: 'रेडियम स्टिकर', mr: 'रेडियम स्टिकर' },
    defaultMain: { en: 'VITA RIDER', hi: 'विटा राइडर', mr: 'विटा रायडर' },
    defaultSub: {
      en: 'CUSTOM CUT DECAL',
      hi: 'कस्टम कट डिकल',
      mr: 'कस्टम कट डिकल',
    },
    defaultW: 14,
    defaultH: 4,
    unit: 'in',
  },
  {
    id: 'canvas-frame',
    serviceId: 'canvas-frames',
    label: { en: 'Canvas Frame', hi: 'कैनवास फ्रेम', mr: 'कॅनव्हास फ्रेम' },
    defaultMain: { en: 'FAMILY PORTRAIT', hi: 'परिवार पोर्ट्रेट', mr: 'कुटुंब पोर्ट्रेट' },
    defaultSub: {
      en: 'STRETCHED CANVAS PRINT',
      hi: 'स्ट्रेच्ड कैनवास प्रिंट',
      mr: 'स्ट्रेच्ड कॅनव्हास प्रिंट',
    },
    defaultW: 18,
    defaultH: 24,
    unit: 'in',
  },
];

const FINISHES: {
  id: FinishId;
  label: string;
  top: string;
  bottom: string;
  border: string;
  text: string;
  sub: string;
  swatch: string;
}[] = [
  {
    id: 'obsidian-brass',
    label: 'Obsidian & Gold',
    top: '#171A22',
    bottom: '#0A0B0F',
    border: '#D4B475',
    text: '#F6F0E6',
    sub: '#D4B475',
    swatch: '#171A22',
  },
  {
    id: 'ember-dark',
    label: 'Carbon & Orange',
    top: '#14151B',
    bottom: '#07080B',
    border: '#FF5A00',
    text: '#F6F0E6',
    sub: '#FF8542',
    swatch: '#FF5A00',
  },
  {
    id: 'ivory-gold',
    label: 'Cream & Brass',
    top: '#F4F1E8',
    bottom: '#E3DDD0',
    border: '#A9843F',
    text: '#0E0F14',
    sub: '#72551C',
    swatch: '#EFEFEB',
  },
  {
    id: 'forest-gold',
    label: 'Deep Forest & Gold',
    top: '#132822',
    bottom: '#091410',
    border: '#D4B475',
    text: '#F6F0E6',
    sub: '#D4B475',
    swatch: '#173A2F',
  },
];

const TEXT_COLORS = [
  { label: 'Ivory', value: '#F6F0E6' },
  { label: 'Signal Orange', value: '#FF5A00' },
  { label: 'Gold', value: '#D4B475' },
  { label: 'Obsidian', value: '#0A0B0F' },
];

const FONTS: { id: FontId; label: string; css: string }[] = [
  { id: 'outfit', label: 'Bold Sans', css: '"Outfit", "Noto Sans Devanagari", sans-serif' },
  { id: 'jakarta', label: 'Clean Sans', css: '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif' },
  { id: 'mono', label: 'Geometric Mono', css: '"JetBrains Mono", monospace' },
  { id: 'serif', label: 'Classic Serif', css: 'Georgia, "Times New Roman", serif' },
];

const GLOWS: { id: GlowId; label: string; hex: string }[] = [
  { id: 'ember', label: 'Orange', hex: '#FF5A00' },
  { id: 'warm', label: 'Warm', hex: '#E8C580' },
  { id: 'white', label: 'White', hex: '#F6F0E6' },
];

export default function LiveStudioPreview({
  lang,
  onSendToQuote,
  standalonePage = false,
}: LiveStudioPreviewProps) {
  const exportFnRef = useRef<(() => string | null) | null>(null);

  const [formatId, setFormatId] = useState<FormatId>('shop-led');
  const [finishId, setFinishId] = useState<FinishId>('obsidian-brass');
  const [fontId, setFontId] = useState<FontId>('outfit');
  const [textColorOverride, setTextColorOverride] = useState<string>('');
  const [glowId, setGlowId] = useState<GlowId>('ember');
  const [ledOn, setLedOn] = useState(true);
  const [customMain, setCustomMain] = useState('');
  const [customSub, setCustomSub] = useState('');
  const [dimW, setDimW] = useState<number>(10);
  const [dimH, setDimH] = useState<number>(4);
  const [viewAngle, setViewAngle] = useState<'front' | 'angle' | 'side'>('angle');

  const format = FORMATS.find((f) => f.id === formatId) ?? FORMATS[0];
  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  const font = FONTS.find((f) => f.id === fontId) ?? FONTS[0];
  const glow = GLOWS.find((g) => g.id === glowId) ?? GLOWS[0];

  const isVehicle = formatId === 'vehicle-plate';
  const isCanvas = formatId === 'canvas-frame';

  const mainText = (customMain || format.defaultMain[lang]).toUpperCase();
  const subText = (customSub || format.defaultSub[lang]).toUpperCase();
  const effectiveTextColor = isVehicle
    ? '#0A0B0F'
    : textColorOverride || finish.text;

  const handleFormatSelect = (id: FormatId) => {
    const next = FORMATS.find((f) => f.id === id) ?? FORMATS[0];
    setFormatId(id);
    setCustomMain('');
    setCustomSub('');
    setTextColorOverride('');
    setDimW(next.defaultW);
    setDimH(next.defaultH);
  };

  const handleReset = () => {
    setFinishId('obsidian-brass');
    setFontId('outfit');
    setTextColorOverride('');
    setGlowId('ember');
    setLedOn(true);
    setCustomMain('');
    setCustomSub('');
    setDimW(format.defaultW);
    setDimH(format.defaultH);
    setViewAngle('angle');
  };

  const handleDownloadPng = () => {
    const dataUrl = exportFnRef.current?.();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `jadhav-arts-${formatId}-preview.png`;
    link.click();
  };

  const designSummary =
    lang === 'en'
      ? `3D Studio Concept — Product: ${format.label.en} | Size: ${dimW}×${dimH} ${format.unit} | Text: "${mainText}" | Subtitle: "${subText}" | Font: ${font.label} | Finish: ${isVehicle ? 'Plate Style' : finish.label} | Lighting: ${isVehicle || isCanvas ? 'N/A' : ledOn ? glow.label : 'OFF'}`
      : lang === 'hi'
        ? `3D स्टूडियो प्रीव्यू — प्रोडक्ट: ${format.label.hi} | साइज़: ${dimW}×${dimH} ${format.unit} | नाम: "${mainText}" | उप-शीर्षक: "${subText}" | फॉन्ट: ${font.label} | फिनिश: ${finish.label} | LED: ${ledOn ? glow.label : 'बंद'}`
        : `3D स्टुडिओ प्रीव्ह्यू — प्रोडक्ट: ${format.label.mr} | साईज: ${dimW}×${dimH} ${format.unit} | नाव: "${mainText}" | उप-शीर्षक: "${subText}" | फॉन्ट: ${font.label} | फिनिश: ${finish.label} | LED: ${ledOn ? glow.label : 'बंद'}`;

  const waHref = buildWhatsAppHref(
    lang === 'en'
      ? `Hello Jadhav Arts (Vita), I created this concept preview in your 3D Design Studio and would like a quotation:\n• ${designSummary}`
      : lang === 'hi'
        ? `नमस्कार जाधव आर्ट्स (विटा), मैंने 3D डिज़ाइन स्टूडियो में यह सैंपल बनाया है, कृपया कोटेशन बताएं:\n• ${designSummary}`
        : `नमस्कार जाधव आर्ट्स (विटा), मी 3D डिझाइन स्टुडिओमध्ये हा नमुना तयार केला आहे, कृपया कोटेशन द्या:\n• ${designSummary}`
  );

  return (
    <section
      id="studio-lab"
      className="drafting-grid-dark relative overflow-hidden border-t border-white/10 py-20 text-[#F6F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF5A00]">
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              {COPY.kicker[lang]}
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F6F0E6]">
              {COPY.heading[lang]}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#C9C4BA] lg:text-right">
              {COPY.subhead[lang]}
            </p>
            {!standalonePage && (
              <Link
                href="/studio"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FF5A00] hover:underline"
              >
                Open Full 3D Studio Page
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Real Three.js 3D Viewport */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#07080C] p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-1.5">
                {(['front', 'angle', 'side'] as const).map((ang) => (
                  <button
                    key={ang}
                    type="button"
                    onClick={() => setViewAngle(ang)}
                    aria-pressed={viewAngle === ang}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                      viewAngle === ang
                        ? 'bg-[#FF5A00] text-[#0A0B0F]'
                        : 'border border-white/15 bg-[#12141B] text-[#C9C4BA] hover:text-[#F6F0E6]'
                    }`}
                  >
                    {ang}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {!isVehicle && !isCanvas && (
                  <button
                    type="button"
                    onClick={() => setLedOn((v) => !v)}
                    aria-pressed={ledOn}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] transition-all ${
                      ledOn
                        ? 'border-[#FF5A00] bg-[#FF5A00] text-[#0A0B0F]'
                        : 'border-white/20 bg-[#12141B] text-[#F6F0E6]'
                    }`}
                  >
                    <Power className="h-3 w-3" aria-hidden="true" />
                    {ledOn ? 'LED ON' : 'LED OFF'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  title={COPY.reset[lang]}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-[#12141B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#C9C4BA] hover:border-[#FF5A00] hover:text-[#F6F0E6]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span className="hidden sm:inline">{COPY.reset[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  title={COPY.download[lang]}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-[#12141B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#C9C4BA] hover:border-[#FF5A00] hover:text-[#F6F0E6]"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span className="hidden sm:inline">{COPY.download[lang]}</span>
                </button>
              </div>
            </div>

            <div className="my-4 flex-1">
              <ThreeBoardViewport
                exportFnRef={exportFnRef}
                config={{
                  formatId,
                  mainText,
                  subText,
                  fontFamily: font.css,
                  textColor: effectiveTextColor,
                  subColor: isVehicle ? '#33363E' : finish.sub,
                  bgColorTop: isVehicle ? '#F7F6F2' : finish.top,
                  bgColorBottom: isVehicle ? '#DCDAD0' : finish.bottom,
                  borderColor: isVehicle ? '#0A0B0F' : finish.border,
                  widthVal: dimW,
                  heightVal: dimH,
                  ledOn,
                  glowHex: glow.hex,
                  viewAngle,
                }}
              />
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-[11px] text-[#C9C4BA]">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono uppercase tracking-[0.12em]">
                <span>{COPY.dragHint[lang]}</span>
                <span className="text-[#D4B475] tabular-nums">
                  {dimW} × {dimH} {format.unit}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#C9C4BA]/75">
                {COPY.disclaimer[lang]}
              </p>
              {isVehicle && (
                <p className="font-medium text-[#D4B475]">{COPY.plateNote[lang]}</p>
              )}
            </div>
          </div>

          {/* Right: Controls Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#101218] p-6 sm:p-7 lg:col-span-5">
            <div className="space-y-5">
              {/* Product selector */}
              <div>
                <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4B475]">
                  Product Type
                </p>
                <div className="flex flex-wrap gap-2">
                  {FORMATS.map((f) => {
                    const active = f.id === formatId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => handleFormatSelect(f.id)}
                        aria-pressed={active}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                          active
                            ? 'border-[#FF5A00] bg-[#FF5A00] text-[#0A0B0F]'
                            : 'border-white/12 bg-[#161922] text-[#C9C4BA] hover:border-[#FF5A00]/60 hover:text-[#F6F0E6]'
                        }`}
                      >
                        {f.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Text inputs */}
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label
                    htmlFor="studio-main-text"
                    className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]"
                  >
                    Main Text
                  </label>
                  <input
                    id="studio-main-text"
                    type="text"
                    maxLength={28}
                    value={customMain}
                    onChange={(e) => setCustomMain(e.target.value)}
                    placeholder={format.defaultMain[lang]}
                    className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#0A0B0F] px-3.5 py-2 text-sm font-semibold text-[#F6F0E6] placeholder:text-[#C9C4BA]/45 focus:border-[#FF5A00] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="studio-sub-text"
                    className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]"
                  >
                    Subtitle / Tagline
                  </label>
                  <input
                    id="studio-sub-text"
                    type="text"
                    maxLength={42}
                    value={customSub}
                    onChange={(e) => setCustomSub(e.target.value)}
                    placeholder={format.defaultSub[lang]}
                    className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#0A0B0F] px-3.5 py-2 text-sm text-[#F6F0E6] placeholder:text-[#C9C4BA]/45 focus:border-[#FF5A00] focus:outline-none"
                  />
                </div>
              </div>

              {/* Dimensions */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="studio-dim-w"
                    className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]"
                  >
                    Width ({format.unit})
                  </label>
                  <input
                    id="studio-dim-w"
                    type="number"
                    min={2}
                    max={48}
                    value={dimW}
                    onChange={(e) =>
                      setDimW(Math.max(2, Math.min(48, Number(e.target.value) || 2)))
                    }
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#0A0B0F] px-3 py-1.5 text-sm text-[#F6F0E6] tabular-nums focus:border-[#FF5A00] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="studio-dim-h"
                    className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]"
                  >
                    Height ({format.unit})
                  </label>
                  <input
                    id="studio-dim-h"
                    type="number"
                    min={2}
                    max={48}
                    value={dimH}
                    onChange={(e) =>
                      setDimH(Math.max(2, Math.min(48, Number(e.target.value) || 2)))
                    }
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#0A0B0F] px-3 py-1.5 text-sm text-[#F6F0E6] tabular-nums focus:border-[#FF5A00] focus:outline-none"
                  />
                </div>
              </div>

              {/* Font selector */}
              <div>
                <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]">
                  Font Style
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {FONTS.map((fn) => (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => setFontId(fn.id)}
                      aria-pressed={fontId === fn.id}
                      className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                        fontId === fn.id
                          ? 'border-[#FF5A00] bg-[#1C202B] text-[#F6F0E6]'
                          : 'border-white/12 bg-[#0A0B0F] text-[#C9C4BA] hover:border-white/30'
                      }`}
                    >
                      {fn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Background finish, text colour, lighting */}
              {!isVehicle && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]">
                      Background Finish
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {FINISHES.map((fin) => (
                        <button
                          key={fin.id}
                          type="button"
                          onClick={() => {
                            setFinishId(fin.id);
                            setTextColorOverride('');
                          }}
                          aria-label={fin.label}
                          title={fin.label}
                          aria-pressed={finishId === fin.id}
                          className={`h-8 w-8 rounded-full border-2 transition-transform ${
                            finishId === fin.id
                              ? 'scale-110 border-[#FF5A00] ring-2 ring-[#FF5A00]/35'
                              : 'border-white/25 hover:scale-105'
                          }`}
                          style={{ backgroundColor: fin.swatch }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]">
                      Text Colour
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {TEXT_COLORS.map((c) => (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => setTextColorOverride(c.value)}
                          aria-label={c.label}
                          title={c.label}
                          aria-pressed={effectiveTextColor === c.value}
                          className={`h-8 w-8 rounded-full border-2 transition-transform ${
                            effectiveTextColor === c.value
                              ? 'scale-110 border-[#FF5A00] ring-2 ring-[#FF5A00]/35'
                              : 'border-white/25 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.value }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {!isVehicle && !isCanvas && (
                <div>
                  <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#C9C4BA]">
                    Backlit LED Tone
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {GLOWS.map((g) => {
                      const active = glowId === g.id && ledOn;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => {
                            setGlowId(g.id);
                            setLedOn(true);
                          }}
                          aria-pressed={active}
                          className={`min-h-[36px] rounded-lg border px-2 text-xs font-bold transition-colors ${
                            active
                              ? 'border-[#FF5A00] bg-[#1C202B] text-[#F6F0E6]'
                              : 'border-white/12 bg-[#0A0B0F] text-[#C9C4BA] hover:border-white/30'
                          }`}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-5 py-2.5 text-sm font-bold text-[#0A0B0F] transition-all hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {COPY.orderWa[lang]}
              </a>
              <button
                type="button"
                onClick={() => onSendToQuote(format.serviceId, designSummary)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-white/18 px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#F6F0E6] transition-colors hover:border-[#FF5A00] hover:text-[#FF5A00]"
              >
                {COPY.sendQuote[lang]}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
