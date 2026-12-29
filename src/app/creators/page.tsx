'use client';

import React, { Suspense } from 'react';
import CreatorsHero from '@/components/sections/creators/CreatorsHero';
import FilterableCreatorGrid from '@/components/sections/creators/FilterCreatorGrid';

export default function CreatorsPage() {
  return (
    <div id="top">
      <CreatorsHero />
      <Suspense fallback={<div className="px-[6%] pb-24 text-center font-mono text-xs text-un-text-gray">LOADING ROSTER...</div>}>
        <FilterableCreatorGrid />
      </Suspense>
    </div>
  );
}
