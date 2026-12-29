'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const Spotlight = () => {
  const lead = {
    id: 'alex-rivers',
    cat: 'UD-01',
    name: 'ALEX RIVERS',
    role: 'MUSIC PRODUCER',
    desc: 'Genre-bending producer blending lo-fi textures with orchestral soundscapes.',
    img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
  };

  const strip = [
    {
      id: 'maya-chen',
      cat: 'UD-02',
      name: 'MAYA CHEN',
      role: 'VISUAL ARTIST',
      desc: 'Contemporary abstract painter exploring color theory.',
      img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=75',
      aspect: 'aspect-[4/5]',
    },
    {
      id: 'jordan-blake',
      cat: 'UD-03',
      name: 'JORDAN BLAKE',
      role: 'POET & WRITER',
      desc: 'Weaving words that capture the soul of the city.',
      img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop&q=75',
      aspect: 'aspect-[4/3]',
    },
    {
      id: 'sam-torres',
      cat: 'UD-04',
      name: 'SAM TORRES',
      role: 'PERFORMANCE ARTIST',
      desc: 'Stage innovator blending dance and technology.',
      img: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=800&auto=format&fit=crop&q=75',
      aspect: 'aspect-[4/5]',
    },
  ];

  return (
    <section className="py-24 px-[5%] border-b border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-un-teal block mb-3">
              03 // LOOKBOOK
            </span>
            <h2 className="font-poster text-5xl sm:text-6xl tracking-wide text-white">
              TALENT <span className="text-un-purple-light">SPOTLIGHT</span>
            </h2>
          </div>

          <Link
            href="/creators"
            className="font-mono text-xs font-bold uppercase tracking-widest text-white hover:text-un-teal transition-colors"
          >
            [ OPEN FULL ARCHIVE ]
          </Link>
        </div>

        {/* Lead Full-Width Feature Spread */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="mb-14 pb-12 border-b border-un-border"
        >
          <Link
            href={`/creators?creator=${lead.id}`}
            data-cursor="view"
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
          >
            <div className="lg:col-span-8 relative aspect-[16/9] overflow-hidden bg-un-bg-card">
              <Image
                src={lead.img}
                alt={lead.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-un-teal">{lead.cat} // LEAD FEATURE</span>
                <span className="text-un-text-gray">{lead.role}</span>
              </div>
              <h3 className="font-poster text-5xl sm:text-6xl text-white group-hover:text-un-purple-light transition-colors">
                {lead.name}
              </h3>
              <p className="font-editorial text-lg text-un-text-gray-light leading-relaxed">
                {lead.desc}
              </p>
              <span className="inline-block font-mono text-xs font-bold tracking-widest text-un-teal pt-2">
                OPEN DOSSIER ↗
              </span>
            </div>
          </Link>
        </motion.div>

        {/* 3-Column Unequal-Height Raw Lookbook Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {strip.map((talent, index) => (
            <motion.div
              key={talent.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: STUDIO_EASE,
              }}
            >
              <Link
                href={`/creators?creator=${talent.id}`}
                data-cursor="view"
                className="group block"
              >
                <div className={`relative ${talent.aspect} overflow-hidden bg-un-bg-card mb-4`}>
                  <Image
                    src={talent.img}
                    alt={talent.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-baseline justify-between font-mono text-[11px] tracking-widest mb-1">
                  <span className="text-un-purple-light">{talent.cat}</span>
                  <span className="text-un-teal">{talent.role}</span>
                </div>
                <h3 className="font-poster text-3xl text-white group-hover:text-un-teal transition-colors mb-1">
                  {talent.name}
                </h3>
                <p className="text-sm text-un-text-gray">{talent.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Spotlight;
