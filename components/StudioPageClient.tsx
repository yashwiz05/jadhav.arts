'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import VigaNavbar from '@/components/VigaNavbar';
import LiveStudioPreview from '@/components/LiveStudioPreview';
import type { Lang, ServiceId } from '@/lib/studio-data';

export default function StudioPageClient() {
  const [lang, setLang] = useState<Lang>('en');
  const router = useRouter();

  const handleSendToQuote = (serviceId: ServiceId, customSummary: string) => {
    const params = new URLSearchParams({
      service: serviceId,
      note: customSummary.slice(0, 400),
    });
    router.push(`/?${params.toString()}#contact`);
  };

  return (
    <div lang={lang} className="min-h-screen bg-[#0A0B0F] text-[#F6F0E6]">
      <VigaNavbar lang={lang} onLangChange={setLang} />
      <main className="pt-20">
        <div className="mx-auto max-w-[1360px] px-5 pt-6 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#C9C4BA] transition-colors hover:text-[#FF5A00]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
        <LiveStudioPreview
          lang={lang}
          onSendToQuote={handleSendToQuote}
          standalonePage
        />
      </main>
    </div>
  );
}
