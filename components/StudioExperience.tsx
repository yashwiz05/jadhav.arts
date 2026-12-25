'use client';

import { useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import StudioSpotlight from '@/components/StudioSpotlight';
import VigaNavbar from '@/components/VigaNavbar';
import VigaHero from '@/components/VigaHero';
import VigaCinemaStage from '@/components/VigaCinemaStage';
import VigaBuiltReveal from '@/components/VigaBuiltReveal';
import LiveStudioPreview from '@/components/LiveStudioPreview';
import VehicleStickersSection from '@/components/VehicleStickersSection';
import WhyChooseAndJourney from '@/components/WhyChooseAndJourney';
import VigaServicesAndStages from '@/components/VigaServicesAndStages';
import VigaGallery from '@/components/VigaGallery';
import VigaQuoteFooter from '@/components/VigaQuoteFooter';
import type { Lang, ServiceId } from '@/lib/studio-data';

const VALID_SERVICE_IDS = new Set<ServiceId>([
  'led-signboards',
  'nameplates-plates',
  'digital-offset',
  'custom-logos',
  'plastic-radium',
  'canvas-frames',
]);

export default function StudioExperience() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get('service') as ServiceId | null;
  const initialService: ServiceId =
    initialServiceParam && VALID_SERVICE_IDS.has(initialServiceParam)
      ? initialServiceParam
      : 'led-signboards';
  const initialNote = (searchParams.get('note') ?? '').slice(0, 600);

  const [lang, setLang] = useState<Lang>('en');
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>(initialService);
  const [selectedNote, setSelectedNote] = useState(initialNote);
  const [quoteAttachment, setQuoteAttachment] = useState<File | null>(null);

  const scrollToContact = useCallback(() => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleRequestQuote = useCallback(
    (serviceId: ServiceId) => {
      setSelectedServiceId(serviceId);
      setSelectedNote('');
      setQuoteAttachment(null);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleRequestSimilar = useCallback(
    (serviceId: ServiceId, projectTitle: string) => {
      setSelectedServiceId(serviceId);
      setSelectedNote(
        lang === 'en'
          ? `Interested in similar work to "${projectTitle}".`
          : lang === 'hi'
            ? `"${projectTitle}" जैसा काम बनवाना है।`
            : `"${projectTitle}" सारखे काम बनवायचे आहे.`
      );
      scrollToContact();
    },
    [scrollToContact, lang]
  );

  const handleSendDesignToQuote = useCallback(
    (serviceId: ServiceId, customSummary: string, file?: File | null) => {
      setSelectedServiceId(serviceId);
      setSelectedNote(customSummary);
      if (file !== undefined) {
        setQuoteAttachment(file);
      }
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <div
      lang={lang}
      className="relative min-h-screen overflow-x-clip bg-[#0A0B0F] text-[#F6F0E6]"
    >
      <div aria-hidden="true" className="studio-grain" />
      <StudioSpotlight />

      <VigaNavbar lang={lang} onLangChange={setLang} />

      <main className="relative">
        <VigaHero lang={lang} />
        <VigaServicesAndStages lang={lang} onRequestQuote={handleRequestQuote} />
        <LiveStudioPreview lang={lang} onSendToQuote={handleSendDesignToQuote} />
        <VehicleStickersSection
          lang={lang}
          onRequestQuoteWithRef={handleSendDesignToQuote}
        />
        <VigaCinemaStage lang={lang} onRequestSimilar={handleRequestSimilar} />
        <VigaGallery lang={lang} onRequestSimilar={handleRequestSimilar} />
        <VigaBuiltReveal lang={lang} />
        <WhyChooseAndJourney lang={lang} />
        <VigaQuoteFooter
          lang={lang}
          selectedServiceId={selectedServiceId}
          notes={selectedNote}
          attachment={quoteAttachment}
          onAttachmentChange={setQuoteAttachment}
          onServiceChange={setSelectedServiceId}
          onNotesChange={setSelectedNote}
        />
      </main>
    </div>
  );
}
