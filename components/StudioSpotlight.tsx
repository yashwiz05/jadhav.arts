'use client';

import { useEffect, useState } from 'react';

export default function StudioSpotlight() {
  const [pos, setPos] = useState({ x: -400, y: -400, visible: false });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!media.matches) return;

    let raf = 0;
    let nextX = -400;
    let nextY = -400;

    const handleMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          setPos({ x: nextX, y: nextY, visible: true });
          raf = 0;
        });
      }
    };

    const handleLeave = () => setPos((prev) => ({ ...prev, visible: false }));

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(255, 90, 0, 0.065), rgba(212, 180, 117, 0.03) 34%, transparent 66%)`,
      }}
    />
  );
}
