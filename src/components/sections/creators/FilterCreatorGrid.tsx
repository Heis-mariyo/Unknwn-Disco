'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import CreatorModal from './CreatorModal';
import allCreators, { Creator } from './AllCreators';
import FilterControls from './FilterControls';
import CreatorGrid from './CreatorGrid';

const FilterableCreatorGrid = () => {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState<'lookbook' | 'index'>('lookbook');
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);

  useEffect(() => {
    const creatorId = searchParams.get('creator');
    if (creatorId) {
      const found = allCreators.find((c) => c.id === creatorId);
      if (found) setSelectedCreator(found);
    }
  }, [searchParams]);

  return (
    <section className="px-[5%] pb-28">
      <div className="max-w-[1440px] mx-auto">
        <FilterControls
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />

        <CreatorGrid
          activeFilter={activeFilter}
          viewMode={viewMode}
          onCreatorClick={setSelectedCreator}
        />

        <AnimatePresence>
          {selectedCreator && (
            <CreatorModal
              creator={selectedCreator}
              onClose={() => setSelectedCreator(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FilterableCreatorGrid;
