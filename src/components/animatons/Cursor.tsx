'use client';

import { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'pointer' | 'view'>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewTarget = target.closest('[data-cursor="view"]');
      const interactiveTarget = target.closest('a, button, input, select, textarea, [role="button"]');

      if (viewTarget) {
        setHoverType('view');
      } else if (interactiveTarget) {
        setHoverType('pointer');
      } else {
        setHoverType('default');
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Center Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-1.5 w-1.5 rounded-full bg-un-teal transition-opacity duration-200 ${
          hoverType === 'view' ? 'opacity-0' : 'opacity-90'
        }`}
      />

      {/* Trailing Editorial Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color] duration-200 ease-out ${
          hoverType === 'view'
            ? '-ml-7 -mt-7 h-14 w-14 border-un-teal bg-un-bg'
            : hoverType === 'pointer'
            ? '-ml-4 -mt-4 h-8 w-8 border-un-purple'
            : '-ml-3.5 -mt-3.5 h-7 w-7 border-un-border-ghost'
        }`}
      >
        {hoverType === 'view' && (
          <span className="font-mono text-[9px] font-bold tracking-widest text-un-teal">
            VIEW
          </span>
        )}
      </div>
    </div>
  );
}
