'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const WhyJoin = () => {
  const items = [
    {
      num: '01',
      title: 'GLOBAL EXPOSURE',
      desc: 'Reach audiences worldwide through our strategic marketing and PR initiatives.',
    },
    {
      num: '02',
      title: 'BRAND DEVELOPMENT',
      desc: 'Work with our team to craft a unique visual and narrative identity that sets you apart.',
    },
    {
      num: '03',
      title: 'CREATIVE COMMUNITY',
      desc: 'Connect with other creators, collaborate on projects, and grow together in a supportive environment.',
    },
  ];

  return (
    <section className="py-20 px-[5%] border-t border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-3">
          02 // BENEFITS
        </span>
        <h2 className="font-poster text-5xl sm:text-6xl text-white mb-14">
          WHY JOIN <span className="text-un-purple-light">UNKNWN DISCO</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-un-border">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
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
              <span className="font-mono text-xs text-un-purple-light block mb-4">
                {item.num}
              </span>
              <h3 className="font-poster text-3xl text-white mb-3">
                {item.title}
              </h3>
              <p className="text-un-text-gray-light leading-relaxed text-sm sm:text-base">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
