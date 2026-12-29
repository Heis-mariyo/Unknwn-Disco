'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import allCreators, { Creator } from './AllCreators';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const CreatorGrid = ({
  activeFilter,
  viewMode,
  onCreatorClick,
}: {
  activeFilter: string;
  viewMode: 'lookbook' | 'index';
  onCreatorClick: (creator: Creator) => void;
}) => {
  const filteredCreators = allCreators.filter(
    (creator) => activeFilter === 'ALL' || creator.category === activeFilter
  );

  if (viewMode === 'index') {
    return (
      <div className="border-t border-un-border">
        <div className="hidden md:grid grid-cols-12 gap-4 py-3 font-mono text-[10px] tracking-widest uppercase text-un-text-gray border-b border-un-border">
          <span className="col-span-2">CAT. NO.</span>
          <span className="col-span-4">ARTIST</span>
          <span className="col-span-2">DISCIPLINE</span>
          <span className="col-span-3">ROLE</span>
          <span className="col-span-1 text-right">ACTION</span>
        </div>

        {filteredCreators.map((talent, index) => (
          <button
            key={talent.id}
            type="button"
            onClick={() => onCreatorClick(talent)}
            className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center py-5 border-b border-un-border hover:bg-un-bg-card px-2 transition-colors group"
          >
            <span className="md:col-span-2 font-mono text-xs text-un-purple-light">
              UD-{String(index + 1).padStart(2, '0')}
            </span>
            <span className="md:col-span-4 font-poster text-2xl sm:text-3xl text-white group-hover:text-un-teal transition-colors">
              {talent.name}
            </span>
            <span className="md:col-span-2 font-mono text-xs text-un-teal">
              {talent.category}
            </span>
            <span className="md:col-span-3 font-editorial text-sm text-un-text-gray-light">
              {talent.role}
            </span>
            <span className="md:col-span-1 md:text-right font-mono text-xs text-un-text-gray group-hover:text-white">
              OPEN ↗
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
    >
      <AnimatePresence mode="popLayout">
        {filteredCreators.map((talent, index) => {
          const isWide = index === 0 || index === 5;
          return (
            <motion.article
              key={talent.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: STUDIO_EASE }}
              layout
              data-cursor="view"
              onClick={() => onCreatorClick(talent)}
              className={`group cursor-pointer ${
                isWide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Raw Edge-to-Edge Photography (No Card Box) */}
              <div
                className={`relative overflow-hidden bg-un-bg-card mb-4 ${
                  isWide ? 'aspect-[16/9]' : 'aspect-[4/5]'
                }`}
              >
                <Image
                  src={talent.img}
                  alt={talent.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Editorial Liner-Notes Caption */}
              <div className="flex items-baseline justify-between font-mono text-[11px] tracking-widest mb-1.5 border-b border-un-border pb-2">
                <span className="text-un-purple-light">
                  UD-{String(index + 1).padStart(2, '0')} // {talent.category}
                </span>
                <span className="text-un-teal">{talent.role}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-poster text-3xl sm:text-4xl text-white group-hover:text-un-teal transition-colors">
                  {talent.name}
                </h3>
                <span className="font-mono text-[11px] text-un-text-gray group-hover:text-white transition-colors">
                  DOSSIER ↗
                </span>
              </div>
              <p className="text-sm text-un-text-gray mt-1 max-w-md">
                {talent.desc}
              </p>
            </motion.article>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
};

export default CreatorGrid;
