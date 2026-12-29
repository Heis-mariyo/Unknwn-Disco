'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { STUDIO_EASE } from '@/components/animatons/MotionPrimitives';

const ContactForm = () => {
  const [sent, setSent] = useState(false);

  const inputStyles =
    'w-full bg-transparent border-b border-un-border-ghost py-3.5 text-white placeholder-un-text-gray focus:outline-none focus:border-un-teal transition-colors duration-200';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: STUDIO_EASE }}
    >
      {sent ? (
        <div className="py-12 space-y-5 border-t border-b border-un-border">
          <span className="font-mono text-xs uppercase tracking-widest text-un-teal block">
            DISPATCH SENT // STUDIO DESK
          </span>
          <h3 className="font-poster text-4xl text-white">
            WE&apos;VE RECEIVED YOUR NOTE.
          </h3>
          <p className="font-editorial text-un-text-gray-light max-w-md">
            Expect a reply from our studio desk within 24–48 hours.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="font-mono text-xs font-bold tracking-widest uppercase text-un-teal hover:text-white transition-colors"
          >
            [ SEND ANOTHER MESSAGE ]
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label
              htmlFor="name"
              className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
            >
              01 / NAME *
            </label>
            <input
              type="text"
              id="name"
              required
              placeholder="Your name"
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
            >
              02 / EMAIL *
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="your.email@example.com"
              className={inputStyles}
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-mono text-[11px] font-bold tracking-widest text-un-purple-light mb-1"
            >
              03 / MESSAGE *
            </label>
            <textarea
              id="message"
              rows={5}
              required
              placeholder="Tell us about your project or inquiry..."
              className={inputStyles}
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="group inline-flex items-stretch border border-un-purple bg-un-purple text-white font-mono text-xs font-bold tracking-widest uppercase transition-colors duration-200 hover:bg-un-purple-light hover:border-un-purple-light hover:text-un-bg"
            >
              <span className="px-7 py-4">SEND MESSAGE</span>
              <span className="px-4 py-4 border-l border-white/25 group-hover:border-un-bg/25">
                ↗
              </span>
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
};

export default ContactForm;
