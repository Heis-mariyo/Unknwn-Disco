'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const WhatWeDo = () => {
  const services = [
    {
      index: '01',
      tag: 'IDENTITY',
      title: 'BRANDING & IDENTITY',
      desc: 'We craft unique visual and narrative identities that make creators unforgettable—from sonic-inspired art direction to cohesive press kits.',
    },
    {
      index: '02',
      tag: 'EXPOSURE',
      title: 'DIGITAL EXPOSURE',
      desc: 'Strategic social storytelling, PR campaigns, and targeted content distribution engineered to expand your global reach.',
    },
    {
      index: '03',
      tag: 'DIRECTION',
      title: 'CREATIVE MANAGEMENT',
      desc: 'End-to-end support for launches, cross-disciplinary collaborations, and long-term artistic direction.',
    },
  ];

  return (
    <section className="py-24 px-[5%] border-b border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-un-purple-light block mb-3">
              02 // STUDIO CAPABILITIES
            </span>
            <h2 className="font-poster text-5xl sm:text-6xl tracking-wide text-white">
              WHAT WE <span className="text-un-teal">DO</span>
            </h2>
          </div>

          <Link
            href="/services"
            className="font-mono text-xs font-bold uppercase tracking-widest text-un-teal hover:text-white transition-colors"
          >
            [ ALL SERVICES ]
          </Link>
        </div>

        {/* Broadsheet Vertical Hairline Columns (No Card Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-un-border">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: STUDIO_EASE,
              }}
              className={`py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 ${
                index < 2 ? 'md:border-r border-un-border' : ''
              } flex flex-col justify-between gap-10`}
            >
              <div>
                <div className="flex items-center justify-between mb-8 font-mono text-xs">
                  <span className="text-un-teal">{service.index}</span>
                  <span className="text-un-text-gray tracking-widest">
                    // {service.tag}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl font-bold text-white mb-4">
                  {service.title}
                </h3>
              </div>

              <p className="text-un-text-gray-light leading-relaxed text-base">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
