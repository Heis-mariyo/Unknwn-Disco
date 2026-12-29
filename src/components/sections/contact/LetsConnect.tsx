'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const LetsConnect = () => {
  const items = [
    {
      num: '01',
      title: 'CREATORS',
      desc: 'Looking to amplify your creative work? Reach out to discuss how we can help build your brand.',
    },
    {
      num: '02',
      title: 'COLLABORATORS',
      desc: "Interested in partnering on projects or campaigns? Let's explore opportunities together.",
    },
    {
      num: '03',
      title: 'MEDIA',
      desc: 'Press inquiries, interviews, and media requests are always welcome. Get in touch with our team.',
    },
  ];

  return (
    <section className="py-20 px-[5%] border-t border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <span className="font-mono text-xs uppercase tracking-widest text-un-purple-light block mb-3">
          CHANNELS // COLLABORATION
        </span>
        <h2 className="font-poster text-5xl sm:text-6xl text-white mb-14">
          LET&apos;S <span className="text-un-teal">CONNECT</span>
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
              <span className="font-mono text-xs text-un-teal block mb-4">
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

export default LetsConnect;
