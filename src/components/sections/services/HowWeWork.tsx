'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const HowWeWork = () => {
  const steps = [
    {
      num: '01',
      title: 'DISCOVERY',
      desc: 'We learn about your creative vision, goals, and unique voice.',
    },
    {
      num: '02',
      title: 'STRATEGY',
      desc: 'We develop a custom roadmap tailored to your brand and audience.',
    },
    {
      num: '03',
      title: 'CREATION',
      desc: 'We bring your brand to life through design, content, and campaigns.',
    },
    {
      num: '04',
      title: 'AMPLIFICATION',
      desc: 'We launch, optimize, and scale your presence across all channels.',
    },
  ];

  return (
    <section className="py-20 px-[5%] border-t border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-un-purple-light block mb-3">
          PROCESS // METHODOLOGY
        </span>
        <h2 className="font-poster text-5xl sm:text-6xl text-white mb-14">
          HOW WE <span className="text-un-teal">WORK</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-un-border">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: STUDIO_EASE,
              }}
              className={`py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 border-b lg:border-b-0 ${
                index < 3 ? 'lg:border-r border-un-border' : ''
              }`}
            >
              <span className="font-mono text-xs text-un-teal block mb-4">
                STEP {step.num}
              </span>
              <h3 className="font-poster text-3xl text-white mb-3">
                {step.title}
              </h3>
              <p className="text-un-text-gray leading-relaxed text-sm sm:text-base">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
