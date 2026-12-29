'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const Hero = () => {
  const filmstrip = [
    {
      id: 'alex-rivers',
      cat: 'UD-01',
      name: 'ALEX RIVERS',
      role: 'SOUND',
      img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=75',
    },
    {
      id: 'maya-chen',
      cat: 'UD-02',
      name: 'MAYA CHEN',
      role: 'VISUAL',
      img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=75',
    },
    {
      id: 'zara-malik',
      cat: 'UD-03',
      name: 'ZARA MALIK',
      role: 'MIXED MEDIA',
      img: '/zara-malik.jpg',
    },
    {
      id: 'sam-torres',
      cat: 'UD-04',
      name: 'SAM TORRES',
      role: 'STAGE',
      img: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?w=600&auto=format&fit=crop&q=75',
    },
  ];

  return (
    <section className="px-[5%] pt-12 pb-16 border-b border-un-border bg-un-bg">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-un-border font-mono text-[11px] tracking-widest uppercase text-un-text-gray">
          <span>ISSUE 01 // 2026</span>
          <span className="text-un-teal">MUSIC • VISUAL ART • LITERATURE • STAGE</span>
          <span>INDEPENDENT COLLECTIVE</span>
        </div>

        {/* Giant Compressed Poster Headline with Inline Cutout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
          className="py-10 md:py-14"
        >
          <h1 className="font-poster uppercase leading-[0.88] tracking-tight text-[15vw] sm:text-[12vw] lg:text-[9.5vw] text-white">
            <span className="block">WE BUILD</span>
            <span className="flex flex-wrap items-center gap-4 sm:gap-6 my-1">
              <span className="text-un-purple-light">VISIBILITY</span>
              {/* Inline Editorial Image Cutout */}
              <span className="relative hidden sm:inline-block w-36 md:w-48 h-20 md:h-28 border border-un-border overflow-hidden align-middle">
                <Image
                  src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=75"
                  alt="Studio session"
                  fill
                  className="object-cover"
                  priority
                />
              </span>
              <span className="text-un-teal">FOR</span>
            </span>
            <span className="block">THE UNSEEN.</span>
          </h1>
        </motion.div>

        {/* Offset Manifesto & Split-Compartment CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-un-border">
          <div className="lg:col-span-5 lg:col-start-1">
            <p className="font-editorial text-lg sm:text-xl text-un-text-gray-light leading-relaxed">
              UNKNWN DISCO is an independent cultural platform amplifying
              musicians, visual artists, writers, and performers who refuse to
              remain in the margins.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-wrap items-center lg:justify-end gap-5">
            {/* Split-Compartment Primary CTA */}
            <Link
              href="/join"
              className="group inline-flex items-stretch border border-un-purple bg-un-purple text-white font-mono text-xs font-bold tracking-widest uppercase transition-colors duration-200 hover:bg-un-purple-light hover:border-un-purple-light hover:text-un-bg"
            >
              <span className="px-6 py-4">WORK WITH US</span>
              <span className="px-4 py-4 border-l border-white/25 group-hover:border-un-bg/25 flex items-center">
                ↗
              </span>
            </Link>

            {/* Bracketed Editorial Secondary CTA */}
            <Link
              href="/creators"
              className="px-5 py-4 font-mono text-xs font-bold tracking-widest uppercase text-un-teal border-b-2 border-transparent hover:border-un-teal transition-colors duration-200"
            >
              [ DISCOVER CREATORS ]
            </Link>
          </div>
        </div>

        {/* Bottom 4-Frame Artist Filmstrip */}
        <div className="pt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {filmstrip.map((item) => (
            <Link
              key={item.id}
              href={`/creators?creator=${item.id}`}
              data-cursor="view"
              className="group block"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-un-bg-card mb-2.5">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-baseline justify-between font-mono text-[10px] tracking-widest">
                <span className="text-white group-hover:text-un-teal transition-colors">
                  {item.cat} / {item.name}
                </span>
                <span className="text-un-text-gray">{item.role}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
