'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const TheName = () => {
  return (
    <section className="py-20 px-[5%] border-b border-un-border bg-un-bg-card">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: STUDIO_EASE }}
        className="max-w-[1440px] mx-auto"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-10">
          03 // ETYMOLOGY
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-y border-un-border py-12">
          <div className="space-y-4">
            <h3 className="font-poster text-6xl sm:text-7xl text-white">
              UNKNWN
            </h3>
            <p className="font-editorial text-lg text-un-text-gray-light leading-relaxed max-w-md">
              Represents the undiscovered talent, the emerging voices, the
              creators who exist in the shadows waiting to be seen.
            </p>
          </div>

          <div className="space-y-4 md:border-l md:border-un-border md:pl-12">
            <h3 className="font-poster text-6xl sm:text-7xl text-un-teal">
              DISCO
            </h3>
            <p className="font-editorial text-lg text-un-text-gray-light leading-relaxed max-w-md">
              Captures the electric energy of creative expression—the lights,
              the movement, the culture, the celebration of artistry in its
              purest form.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TheName;
