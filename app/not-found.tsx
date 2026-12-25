import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/business-config';

export default function NotFound() {
  return (
    <main className="drafting-grid-dark flex min-h-screen flex-col items-center justify-center px-5 text-center text-[#F6F0E6]">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF5A00]">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#F6F0E6] sm:text-5xl">
        {BUSINESS_CONFIG.brandName}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C9C4BA] sm:text-base">
        The page you are looking for could not be found. Return to the main site
        to explore our signage, nameplates, vehicle stickers, printing, and framing
        services.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF5A00] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0A0B0F] transition-transform hover:scale-[1.02]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
}
