'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STUDIO_EASE } from './animatons/MotionPrimitives';

const ArrowUpIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m-7 7l7-7 7 7" />
  </svg>
);

export function FloatingButtons() {
  return (
    <a
      href="#top"
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 w-10 h-10 border border-un-border-ghost bg-un-bg-card flex items-center justify-center text-white transition-colors duration-200 hover:bg-un-teal hover:text-un-bg hover:border-un-teal"
    >
      <ArrowUpIcon />
    </a>
  );
}

const navRoutes = [
  {
    name: 'HOME',
    path: '/',
    cat: 'UD-00',
    note: 'Exhibition spread, featured disciplines & talent spotlight.',
    img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&auto=format&fit=crop&q=75',
  },
  {
    name: 'ABOUT',
    path: '/about',
    cat: 'UD-01',
    note: 'Origin story, etymology & cultural manifesto.',
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&auto=format&fit=crop&q=75',
  },
  {
    name: 'SERVICES',
    path: '/services',
    cat: 'UD-02',
    note: 'Brand identity, digital exposure & artist management.',
    img: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=700&auto=format&fit=crop&q=75',
  },
  {
    name: 'CREATORS',
    path: '/creators',
    cat: 'UD-03',
    note: 'Curated roster of musicians, writers, painters & performers.',
    img: '/zara-malik.jpg',
  },
  {
    name: 'JOIN',
    path: '/join',
    cat: 'UD-04',
    note: 'Open call submissions for independent artists.',
    img: '/river-stone.png',
  },
  {
    name: 'CONTACT',
    path: '/contact',
    cat: 'UD-05',
    note: 'Studio desk, collaborations & press inquiries.',
    img: '/phoenix-ray.png',
  },
];

export function Header() {
  const pathname = usePathname();
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useEffect(() => {
    const activeIdx = navRoutes.findIndex((r) => r.path === pathname);
    if (activeIdx !== -1) setHoveredIdx(activeIdx);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDirectoryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentRoute = navRoutes.find((r) => r.path === pathname) || navRoutes[0];
  const previewRoute = navRoutes[hoveredIdx] || currentRoute;

  return (
    <>
      {/* Top Print-Zine Masthead */}
      <header className="relative z-40 border-b border-un-border bg-un-bg px-[5%] py-5">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Left: Catalog Stamp */}
          <div className="flex items-center gap-4">
            <Link href="/" className="group flex items-baseline gap-2.5">
              <span className="font-poster text-2xl sm:text-3xl tracking-wide text-white group-hover:text-un-teal transition-colors">
                UNKNWN DISCO
              </span>
              <span className="font-mono text-[10px] tracking-widest text-un-purple-light">
                {currentRoute.cat}
              </span>
            </Link>
          </div>

          {/* Center: Masthead Tagline */}
          <div className="hidden lg:block font-mono text-[10px] tracking-[0.22em] uppercase text-un-text-gray">
            INDEPENDENT CULTURE &amp; EXHIBITION ARCHIVE
          </div>

          {/* Right: Split-Compartment Directory Trigger */}
          <button
            type="button"
            onClick={() => setDirectoryOpen((prev) => !prev)}
            aria-expanded={directoryOpen}
            aria-label="Toggle Cultural Directory"
            className="group inline-flex items-stretch border border-un-border-ghost bg-un-bg-card text-white font-mono text-xs tracking-widest uppercase transition-colors duration-200 hover:border-un-teal"
          >
            <span className="px-4 py-2.5 group-hover:text-un-teal transition-colors">
              {directoryOpen ? 'CLOSE' : 'INDEX'}
            </span>
            <span className="px-3.5 py-2.5 border-l border-un-border-ghost bg-un-bg text-un-purple-light group-hover:bg-un-teal group-hover:text-un-bg group-hover:border-un-teal transition-colors">
              {directoryOpen ? '×' : '+'}
            </span>
          </button>
        </div>
      </header>

      {/* Bottom-Left Compact Floating Route Dock (Desktop) */}
      <nav
        aria-label="Quick Route Dock"
        className="hidden lg:flex fixed bottom-6 left-[5%] z-40 border border-un-border bg-un-bg"
      >
        {navRoutes.map((route) => {
          const isActive = pathname === route.path;
          return (
            <Link
              key={route.path}
              href={route.path}
              className={`px-3.5 py-2 font-mono text-[10px] tracking-widest uppercase border-r last:border-r-0 border-un-border transition-colors duration-150 ${
                isActive
                  ? 'bg-un-purple text-white font-bold'
                  : 'text-un-text-gray hover:text-white hover:bg-un-bg-card'
              }`}
            >
              {route.name}
            </Link>
          );
        })}
      </nav>

      {/* Full-Screen Cultural Directory Overlay */}
      <AnimatePresence>
        {directoryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="fixed inset-0 z-50 bg-un-bg flex flex-col justify-between px-[5%] py-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Cultural Directory"
          >
            {/* Overlay Top Bar */}
            <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between border-b border-un-border pb-5">
              <span className="font-mono text-xs tracking-widest text-un-teal">
                DIRECTORY // SELECT DESTINATION
              </span>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                className="inline-flex items-stretch border border-un-border-ghost bg-un-bg-card text-white font-mono text-xs tracking-widest uppercase hover:border-un-teal"
              >
                <span className="px-4 py-2">ESC</span>
                <span className="px-3.5 py-2 border-l border-un-border-ghost bg-un-teal text-un-bg font-bold">
                  ×
                </span>
              </button>
            </div>

            {/* Split Directory Body */}
            <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 py-10 items-center my-auto">
              <ul className="lg:col-span-7 divide-y divide-un-border border-y border-un-border">
                {navRoutes.map((route, idx) => {
                  const isActive = pathname === route.path;
                  return (
                    <li
                      key={route.path}
                      onMouseEnter={() => setHoveredIdx(idx)}
                    >
                      <Link
                        href={route.path}
                        onClick={() => setDirectoryOpen(false)}
                        className="group flex items-baseline justify-between py-4 sm:py-5 transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs text-un-purple-light">
                            {route.cat}
                          </span>
                          <span
                            className={`font-poster text-4xl sm:text-6xl tracking-wide transition-colors duration-150 ${
                              isActive
                                ? 'text-un-teal'
                                : 'text-white group-hover:text-un-purple-light'
                            }`}
                          >
                            {route.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-un-text-gray group-hover:text-un-teal transition-colors">
                          OPEN ↗
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Right Preview Plate */}
              <div className="hidden lg:flex lg:col-span-5 flex-col gap-5">
                <div className="relative aspect-[4/3] w-full border border-un-border overflow-hidden bg-un-bg-card">
                  <Image
                    src={previewRoute.img}
                    alt={previewRoute.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-un-border pt-4">
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-un-teal block mb-1">
                      {previewRoute.cat} // {previewRoute.name}
                    </span>
                    <p className="font-editorial text-lg text-un-text-gray-light">
                      {previewRoute.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlay Footer */}
            <div className="max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-un-border pt-5 font-mono text-[11px] text-un-text-gray">
              <span>HELLO@UNKNWNDISCO.COM</span>
              <span>VISIBILITY • ENERGY • CULTURE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
