'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const JoinForm = () => {
  const [submitted, setSubmitted] = useState(false);

  // Bottom-bordered zine input styling
  const inputStyles =
    'w-full bg-transparent border-b border-un-border-ghost py-3.5 text-white placeholder-un-text-gray focus:outline-none focus:border-un-teal transition-colors duration-200';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.section
      className="py-20 px-[5%]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: STUDIO_EASE }}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left Editorial Pitch */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-un-purple-light block">
            01 // SUBMISSION DOSSIER
          </span>
          <h2 className="font-poster text-4xl sm:text-5xl text-white tracking-wide leading-none">
            SHOW US WHAT YOU&apos;RE BUILDING.
          </h2>
          <p className="font-editorial text-lg text-un-text-gray-light leading-relaxed">
            Whether you produce late-night electronic records, paint large-scale
            canvases, write poetry, or direct live stage experiences—we review
            every submission personally.
          </p>
          <div className="border-t border-un-border pt-6 space-y-2.5 font-mono text-xs text-un-text-gray">
            <div>✦ RESPONSE TIME: 3–5 BUSINESS DAYS</div>
            <div>✦ ALL DISCIPLINES WELCOME</div>
            <div>✦ ZERO SUBMISSION FEES</div>
          </div>
        </div>

        {/* Right Zine Form */}
        <div className="lg:col-span-7 lg:border-l lg:border-un-border lg:pl-14">
          {submitted ? (
            <div className="py-12 space-y-5 border-t border-b border-un-border">
              <span className="font-mono text-xs uppercase tracking-widest text-un-teal block">
                SUBMISSION RECEIVED // UD-2026
              </span>
              <h3 className="font-poster text-4xl text-white">
                THANK YOU FOR SHARING YOUR WORK.
              </h3>
              <p className="font-editorial text-un-text-gray-light max-w-md">
                Our curatorial team will review your portfolio and reach out via
                email within 3–5 business days.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="font-mono text-xs font-bold tracking-widest uppercase text-un-teal hover:text-white transition-colors"
              >
                [ SUBMIT ANOTHER APPLICATION ]
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label
                  htmlFor="fullName"
                  className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
                >
                  01 / FULL NAME *
                </label>
                <input
                  type="text"
                  id="fullName"
                  required
                  placeholder="Your full name"
                  className={inputStyles}
                  suppressHydrationWarning={true}
                />
              </div>

              <div>
                <label
                  htmlFor="talentType"
                  className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
                >
                  02 / FIELD / TALENT TYPE *
                </label>
                <select
                  id="talentType"
                  required
                  className={`${inputStyles} bg-un-bg`}
                  suppressHydrationWarning={true}
                >
                  <option value="">Select your field</option>
                  <option value="music">Music</option>
                  <option value="writing">Writing</option>
                  <option value="visual">Visual Art</option>
                  <option value="performance">Performance</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="bio"
                  className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
                >
                  03 / SHORT BIO *
                </label>
                <textarea
                  id="bio"
                  rows={4}
                  required
                  placeholder="Tell us about yourself and your creative work..."
                  className={inputStyles}
                  suppressHydrationWarning={true}
                />
              </div>

              <div>
                <label
                  htmlFor="portfolio"
                  className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
                >
                  04 / PORTFOLIO OR SOCIAL LINKS *
                </label>
                <input
                  type="url"
                  id="portfolio"
                  required
                  placeholder="https://your-portfolio.com"
                  className={inputStyles}
                  suppressHydrationWarning={true}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
                >
                  05 / EMAIL *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="your.email@example.com"
                  className={inputStyles}
                  suppressHydrationWarning={true}
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="group inline-flex items-stretch border border-un-purple bg-un-purple text-white font-mono text-xs font-bold tracking-widest uppercase transition-colors duration-200 hover:bg-un-purple-light hover:border-un-purple-light hover:text-un-bg"
                >
                  <span className="px-7 py-4">SUBMIT APPLICATION</span>
                  <span className="px-4 py-4 border-l border-white/25 group-hover:border-un-bg/25">
                    ↗
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default JoinForm;
