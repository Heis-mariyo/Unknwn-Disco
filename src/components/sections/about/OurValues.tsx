'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const OurValues = () => {
  const values = [
    {
      num: '01',
      title: 'AUTHENTICITY',
      desc: 'We celebrate raw, genuine creativity. No filters. No pretense. Just real art from real people.',
    },
    {
      num: '02',
      title: 'VISIBILITY',
      desc: 'Talent without exposure is potential unrealized. We build bridges between creators and the world.',
    },
    {
      num: '03',
      title: 'COMMUNITY',
      desc: 'We foster connections between creators, collaborators, and audiences who share a passion for authentic expression.',
    },
  ];

  return (
    <section className="py-20 px-[5%] bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-un-purple-light block mb-3">
          04 // PRINCIPLES
        </span>
        <h2 className="font-poster text-5xl sm:text-6xl text-white mb-12">
          OUR <span className="text-un-teal">VALUES</span>
        </h2>

        <div className="border-t border-un-border">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: STUDIO_EASE,
              }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline py-8 border-b border-un-border"
            >
              <span className="md:col-span-2 font-mono text-xs text-un-teal">
                {value.num}
              </span>
              <h3 className="md:col-span-4 font-poster text-3xl sm:text-4xl text-white">
                {value.title}
              </h3>
              <p className="md:col-span-6 font-editorial text-lg text-un-text-gray-light leading-relaxed">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurValues;
