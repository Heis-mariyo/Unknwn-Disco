'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const OurMission = () => {
  const pillars = [
    {
      num: '01',
      text: 'Build powerful, authentic brand identities for independent creators.',
    },
    {
      num: '02',
      text: 'Create strategic pathways to global exposure and cultural reach.',
    },
    {
      num: '03',
      text: 'Foster a community where creativity and visibility collide.',
    },
  ];

  return (
    <section className="py-20 px-[5%] border-b border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-3">
              02 // PURPOSE
            </span>
            <h2 className="font-poster text-5xl sm:text-6xl text-white">
              OUR <span className="text-un-purple-light">MISSION</span>
            </h2>
          </div>
          <p className="font-editorial text-lg text-un-text-gray-light max-w-md">
            Every creator deserves an audience. Every voice deserves to be
            heard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-un-border">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: STUDIO_EASE,
              }}
              className={`py-8 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 ${
                index < 2 ? 'md:border-r border-un-border' : ''
              }`}
            >
              <span className="font-mono text-xs text-un-teal block mb-4">
                {pillar.num}
              </span>
              <p className="font-editorial text-2xl font-bold text-white leading-snug">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMission;
