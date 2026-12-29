'use client';

import React from 'react';
import allCreators from './AllCreators';

const FilterControls = ({
  activeFilter,
  setActiveFilter,
  viewMode,
  setViewMode,
}: {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  viewMode: 'lookbook' | 'index';
  setViewMode: (mode: 'lookbook' | 'index') => void;
}) => {
  const filters = [
    { label: 'ALL', value: 'ALL' },
    { label: 'MUSIC', value: 'MUSIC' },
    { label: 'WRITING', value: 'WRITING' },
    { label: 'VISUAL ART', value: 'VISUAL' },
    { label: 'PERFORMANCE', value: 'PERFORMANCE' },
  ];

  const getCount = (val: string) =>
    val === 'ALL'
      ? allCreators.length
      : allCreators.filter((c) => c.category === val).length;

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-8 border-b border-un-border mb-12">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`px-4 py-2 font-mono text-xs tracking-widest uppercase border transition-colors duration-150 ${
                isActive
                  ? 'bg-un-purple border-un-purple text-white font-bold'
                  : 'bg-transparent border-un-border text-un-text-gray hover:text-white hover:border-un-border-ghost'
              }`}
            >
              {filter.label} ({String(getCount(filter.value)).padStart(2, '0')})
            </button>
          );
        })}
      </div>

      {/* Lookbook / Archive Index View Toggle */}
      <div className="inline-flex border border-un-border self-start md:self-auto">
        <button
          type="button"
          onClick={() => setViewMode('lookbook')}
          className={`px-4 py-2 font-mono text-[11px] tracking-widest uppercase transition-colors ${
            viewMode === 'lookbook'
              ? 'bg-un-teal text-un-bg font-bold'
              : 'bg-un-bg text-un-text-gray hover:text-white'
          }`}
        >
          LOOKBOOK
        </button>
        <button
          type="button"
          onClick={() => setViewMode('index')}
          className={`px-4 py-2 font-mono text-[11px] tracking-widest uppercase border-l border-un-border transition-colors ${
            viewMode === 'index'
              ? 'bg-un-teal text-un-bg font-bold'
              : 'bg-un-bg text-un-text-gray hover:text-white'
          }`}
        >
          ARCHIVE INDEX
        </button>
      </div>
    </div>
  );
};

export default FilterControls;
