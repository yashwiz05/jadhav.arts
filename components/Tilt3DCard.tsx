'use client';

import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: 'gold' | 'ember';
  onClick?: () => void;
}

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  glareColor = 'gold',
  onClick,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * (maxTilt * 2);
    const rotX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -4px, 0)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform(
      'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)'
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowRgba =
    glareColor === 'ember'
      ? 'rgba(249, 115, 22, 0.16)'
      : 'rgba(212, 180, 117, 0.15)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition:
          glare.opacity === 1
            ? 'transform 110ms ease-out'
            : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`gallery-plinth metallic-sheen will-change-transform ${className}`}
    >
      {/* Dynamic pointer light reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, ${glowRgba}, transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
}
