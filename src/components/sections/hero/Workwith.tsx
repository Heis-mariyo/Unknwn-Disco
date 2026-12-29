'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const WorkWith = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const disciplines = [
    {
      num: '01',
      title: 'MUSICIANS & PRODUCERS',
      tag: 'SOUND // AUDIO ARCHIVE',
      desc: 'Amplify your sound, craft visual worlds around your releases, and reach audiences worldwide without compromising your sonic identity.',
      deliverable: 'Sonic Branding • Release Campaigns • Press Kits',
    },
    {
      num: '02',
      title: 'WRITERS & POETS',
      tag: 'WORD // LITERATURE',
      desc: 'Share your words with readers who need to hear them through independent editorial publishing, spoken-word showcases, and storytelling.',
      deliverable: 'Editorial Features • Book Launches • Spoken Word',
    },
    {
      num: '03',
      title: 'PAINTERS & VISUAL ARTISTS',
      tag: 'FORM // EXHIBITION',
      desc: 'Showcase your art to collectors, curators, and cultural enthusiasts in curated digital spaces designed like contemporary galleries.',
      deliverable: 'Digital Exhibitions • Collector Outreach • Catalogs',
    },
    {
      num: '04',
      title: 'PERFORMERS & TALENT',
      tag: 'STAGE // MOTION',
      desc: 'Build your presence, document your live craft, and captivate audiences well beyond the physical venue.',
      deliverable: 'Stage Documentation • Tour Identity • Booking Visibility',
    },
  ];

  const active = disciplines[activeIdx];

  return (
    <section className="py-24 px-[5%] border-b border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center justify-between mb-12 font-mono text-xs tracking-widest uppercase">
          <span className="text-un-teal">01 // WHO WE WORK WITH</span>
          <span className="text-un-text-gray hidden sm:inline">
            SELECT A DISCIPLINE
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: Giant Typographic Selector (No Cards) */}
          <div className="lg:col-span-7 divide-y divide-un-border border-y border-un-border">
            {disciplines.map((item, index) => {
              const isSelected = activeIdx === index;
              return (
                <button
                  key={item.title}
                  type="button"
                  onMouseEnter={() => setActiveIdx(index)}
                  onClick={() => setActiveIdx(index)}
                  className="w-full text-left py-6 flex items-baseline justify-between gap-6 group transition-colors"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'text-un-teal' : 'text-un-text-gray'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`font-poster text-3xl sm:text-5xl tracking-wide transition-colors duration-200 ${
                        isSelected
                          ? 'text-un-purple-light'
                          : 'text-white/70 group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-xs transition-transform duration-200 ${
                      isSelected
                        ? 'text-un-teal translate-x-0'
                        : 'text-un-text-gray -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                  >
                    ACTIVE
                  </span>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Live Editorial Specification Panel */}
          <div className="lg:col-span-5 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: STUDIO_EASE }}
                className="border-l-2 border-un-teal pl-6 py-2 space-y-6"
              >
                <span className="font-mono text-xs tracking-widest text-un-purple-light block">
                  {active.tag}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {active.desc}
                </h3>
                <div className="pt-4 border-t border-un-border">
                  <span className="font-mono text-[10px] tracking-widest text-un-text-gray block mb-2">
                    FOCUS AREAS
                  </span>
                  <p className="font-mono text-xs text-un-teal">
                    {active.deliverable}
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href="/creators"
                    className="font-mono text-xs font-bold tracking-widest uppercase text-white hover:text-un-teal transition-colors"
                  >
                    [ VIEW {active.title.split(' ')[0]} ROSTER ]
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkWith;
