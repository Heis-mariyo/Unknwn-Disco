'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Creator } from './AllCreators';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

interface CreatorModalProps {
  creator: Creator;
  onClose: () => void;
}

export default function CreatorModal({ creator, onClose }: CreatorModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-un-bg/95 p-4"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${creator.name} profile`}
    >
      <motion.div
        className="relative w-full max-w-4xl overflow-hidden bg-un-bg-card border border-un-border-ghost"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.25, ease: STUDIO_EASE }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* LEFT: Portrait */}
          <div className="relative h-72 w-full md:col-span-5 md:h-[520px] border-b md:border-b-0 md:border-r border-un-border">
            <Image
              src={creator.img}
              alt={creator.name}
              fill
              className="object-cover"
            />
          </div>

          {/* RIGHT: Artist Dossier */}
          <div className="flex flex-col justify-between p-8 md:p-10 md:col-span-7">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest border-b border-un-border pb-3 mb-6">
                <span className="text-un-purple-light">
                  {creator.category} // DOSSIER
                </span>
                <span className="text-un-teal">{creator.role}</span>
              </div>

              <h2 className="font-poster text-4xl sm:text-5xl text-white tracking-wide mb-6">
                {creator.name}
              </h2>

              <p className="font-editorial text-un-text-gray-light leading-relaxed text-base sm:text-lg">
                {creator.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-6 mt-8 border-t border-un-border">
              <Link
                href="/contact"
                className="group inline-flex items-stretch border border-un-purple bg-un-purple text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-un-purple-light hover:border-un-purple-light hover:text-un-bg transition-colors"
              >
                <span className="px-5 py-3">COLLABORATE</span>
                <span className="px-3.5 py-3 border-l border-white/25 group-hover:border-un-bg/25">
                  ↗
                </span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 border border-un-border-ghost font-mono text-xs font-bold tracking-widest text-un-text-gray hover:text-white hover:border-white transition-colors"
              >
                [ CLOSE ]
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 px-2.5 py-1 bg-un-bg border border-un-border font-mono text-xs text-un-text-gray hover:text-white hover:border-white transition-colors"
        >
          ESC ×
        </button>
      </motion.div>
    </motion.div>
  );
}
