'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const OurStory = () => {
  return (
    <section className="py-20 px-[5%] border-b border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-un-border">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-un-purple-light block mb-4">
              01 // ORIGIN STORY
            </span>
            <blockquote className="font-editorial text-3xl sm:text-4xl font-bold text-white leading-tight">
              &ldquo;The world&apos;s most powerful creators often remain
              invisible—not for lack of talent, but for lack of
              infrastructure.&rdquo;
            </blockquote>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: STUDIO_EASE }}
            className="lg:col-span-7 lg:border-l lg:border-un-border lg:pl-12 space-y-6 text-un-text-gray-light text-lg leading-relaxed"
          >
            <p>
              UNKNWN DISCO exists at the intersection of art, culture, and
              strategic visibility. Our mission is to give voice to the
              voiceless, light to the unknown, and a platform to those who dare
              to create authentically.
            </p>
            <p>
              From underground musicians to emerging visual artists, from poets
              to performers—we transform creative passion into lasting cultural
              impact.
            </p>
          </motion.div>
        </div>

        {/* Full-Width Typographic Banner */}
        <div className="pt-12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <span className="font-mono text-xs tracking-widest text-un-teal">
            COLLECTIVE ETHOS
          </span>
          <p className="font-poster text-4xl sm:text-6xl tracking-wide text-white">
            UNDERGROUND TO <span className="text-un-purple-light">LUMINOUS.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
