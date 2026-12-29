'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const ServicesList = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const services = [
    {
      num: '01',
      title: 'BRANDING & IDENTITY',
      desc: 'We craft unique visual and narrative identities that capture your essence and make you unforgettable.',
      items: [
        'Logo & Visual Identity Design',
        'Brand Story Development',
        'Style Guide Creation',
        'Content Strategy',
      ],
    },
    {
      num: '02',
      title: 'DIGITAL EXPOSURE',
      desc: 'Strategic social media management, PR campaigns, and content distribution to expand your reach globally.',
      items: [
        'Social Media Management',
        'PR & Media Outreach',
        'Content Distribution',
        'Growth Strategy',
      ],
    },
    {
      num: '03',
      title: 'ARTIST SUPPORT',
      desc: 'End-to-end support for creative projects, collaborations, and career development in the creative industry.',
      items: [
        'Project Management',
        'Collaboration Facilitation',
        'Career Development',
        'Creative Direction',
      ],
    },
    {
      num: '04',
      title: 'CONSULTING',
      desc: 'Expert guidance on brand positioning, market strategy, and building sustainable creative careers.',
      items: [
        'Brand Positioning',
        'Market Analysis',
        'Strategy Development',
        'One-on-One Coaching',
      ],
    },
  ];

  return (
    <section className="py-16 px-[5%] bg-un-bg">
      <div className="max-w-[1440px] mx-auto border-t border-un-border">
        {services.map((service, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={service.title} className="border-b border-un-border">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="w-full text-left py-8 flex items-baseline justify-between gap-6 group"
              >
                <div className="flex items-baseline gap-6">
                  <span
                    className={`font-mono text-xs ${
                      isOpen ? 'text-un-teal' : 'text-un-text-gray'
                    }`}
                  >
                    {service.num}
                  </span>
                  <h2
                    className={`font-poster text-4xl sm:text-6xl tracking-wide transition-colors ${
                      isOpen
                        ? 'text-un-purple-light'
                        : 'text-white group-hover:text-un-teal'
                    }`}
                  >
                    {service.title}
                  </h2>
                </div>
                <span className="font-mono text-sm text-un-text-gray">
                  {isOpen ? '[ − ]' : '[ + ]'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: STUDIO_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pb-10 pl-0 sm:pl-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <p className="lg:col-span-6 font-editorial text-lg text-un-text-gray-light leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="lg:col-span-6 flex flex-wrap gap-2.5 items-start">
                        {service.items.map((item) => (
                          <span
                            key={item}
                            className="font-mono text-xs px-3.5 py-2 border border-un-border text-un-teal"
                          >
                            ✦ {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesList;
