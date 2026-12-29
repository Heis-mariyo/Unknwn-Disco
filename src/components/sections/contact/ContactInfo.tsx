'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const ContactInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08, ease: STUDIO_EASE }}
      className="lg:border-l lg:border-un-border lg:pl-12 divide-y divide-un-border border-y border-un-border"
    >
      <div className="py-7">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-un-teal mb-2">
          DIRECT EMAIL
        </h3>
        <a
          href="mailto:hello@unknwndisco.com"
          className="font-editorial text-2xl font-bold text-white hover:text-un-teal transition-colors"
        >
          hello@unknwndisco.com ↗
        </a>
      </div>

      <div className="py-7">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-un-purple-light mb-4">
          SOCIAL CHANNELS
        </h3>
        <div className="flex flex-wrap gap-2">
          {['TWITTER', 'INSTAGRAM', 'YOUTUBE', 'SOUNDCLOUD'].map((ch) => (
            <a
              key={ch}
              href="#"
              className="px-3.5 py-2 border border-un-border font-mono text-xs text-un-text-gray-light hover:bg-un-teal hover:text-un-bg hover:border-un-teal transition-colors"
            >
              {ch} ↗
            </a>
          ))}
        </div>
      </div>

      <div className="py-7">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-un-teal mb-2">
          RESPONSE WINDOW
        </h3>
        <p className="font-editorial text-base text-un-text-gray-light leading-relaxed">
          We typically respond to all inquiries within 24–48 hours during
          business days.
        </p>
      </div>
    </motion.div>
  );
};

export default ContactInfo;
