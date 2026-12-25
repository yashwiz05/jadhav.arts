import type { Metadata } from 'next';
import StudioPageClient from '@/components/StudioPageClient';

export const metadata: Metadata = {
  title: '3D Design Studio — Interactive Signage Preview',
  description:
    'Customise LED shop signboards, bungalow nameplates, radium stickers, number plates, and canvas frames interactively in 3D before requesting a quote from Jadhav Arts.',
  alternates: {
    canonical: '/studio',
  },
};

export default function StudioPage() {
  return <StudioPageClient />;
}
