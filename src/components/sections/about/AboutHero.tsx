'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const AboutHero = () => {
  return (
    <section className="pt-12 pb-16 px-[5%] border-b border-un-border bg-un-bg">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: STUDIO_EASE }}
        className="max-w-[1440px] mx-auto"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-4">
          MANIFESTO // ABOUT UNKNWN DISCO
        </span>
        <h1 className="font-poster text-6xl sm:text-8xl lg:text-[7.5rem] leading-[0.88] tracking-tight text-white max-w-6xl">
          TURN THE <span className="text-un-purple-light">UNKNOWN</span> INTO{' '}
          <span className="text-un-teal">ICONS.</span>
        </h1>
      </motion.div>
    </section>
  );
};

export default AboutHero;
