import { Suspense } from 'react';
import StudioExperience from '@/components/StudioExperience';

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0A0B0F]" />}>
      <StudioExperience />
    </Suspense>
  );
}
