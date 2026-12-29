'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const ContactHero = () => {
  return (
    <motion.section
      className="pt-12 pb-12 px-[5%] border-b border-un-border bg-un-bg"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: STUDIO_EASE }}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-3">
            STUDIO DESK // INQUIRIES
          </span>
          <h1 className="font-poster text-6xl sm:text-8xl leading-[0.88] tracking-tight text-white">
            LET&apos;S CREATE{' '}
            <span className="text-un-purple-light">SOMETHING THAT ECHOES.</span>
          </h1>
        </div>
        <div className="lg:col-span-4">
          <p className="font-editorial text-base sm:text-lg text-un-text-gray-light leading-relaxed">
            Have a project in mind? Want to collaborate or book a featured
            creator? We&apos;d love to hear from you.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactHero;
