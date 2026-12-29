'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const CallToAction = () => {
  return (
    <section className="py-24 px-[5%] bg-un-bg">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: STUDIO_EASE }}
        className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-t-2 border-b-2 border-un-border py-16"
      >
        <div className="lg:col-span-8">
          <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-4">
            OPEN CALL // 2026 SUBMISSIONS
          </span>
          <h2 className="font-poster text-6xl sm:text-7xl md:text-8xl leading-[0.88] tracking-tight text-white">
            YOU CREATE.{' '}
            <span className="text-un-purple-light">WE AMPLIFY.</span>
          </h2>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <p className="font-editorial text-lg text-un-text-gray-light leading-relaxed">
            Join an independent collective of musicians, artists, writers, and
            performers shaping culture on their own terms.
          </p>
          <Link
            href="/join"
            className="group inline-flex items-stretch border border-un-teal bg-un-teal text-un-bg font-mono text-xs font-bold tracking-widest uppercase transition-colors duration-200 hover:bg-white hover:border-white"
          >
            <span className="px-6 py-4">SUBMIT YOUR WORK</span>
            <span className="px-4 py-4 border-l border-un-bg/20 flex items-center">
              ↗
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default CallToAction;
