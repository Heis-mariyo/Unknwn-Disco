'use client';

import React from 'react';
import ContactHero from '@/components/sections/contact/ContactHero';
import ContactForm from '@/components/sections/contact/ContactForm';
import ContactInfo from '@/components/sections/contact/ContactInfo';
import LetsConnect from '@/components/sections/contact/LetsConnect';

export default function ContactPage() {
  return (
    <div id="top">
      <ContactHero />
      <section className="py-20 px-[6%]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
        </div>
      </section>
      <LetsConnect />
    </div>
  );
}
