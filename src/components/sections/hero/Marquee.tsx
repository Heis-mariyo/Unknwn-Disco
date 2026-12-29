import React from 'react';

const Marquee = () => {
  const items = [
    'CULTURE',
    'COMMUNITY',
    'CREATIVITY',
    'BRANDING',
    'EXPOSURE',
    'STRATEGY',
  ];

  const renderTrack = (keyPrefix: string) =>
    items.map((item, idx) => (
      <span key={`${keyPrefix}-${item}`} className="inline-flex items-center">
        <span
          className={`mx-6 font-poster text-2xl md:text-3xl tracking-wider ${
            idx % 2 === 0 ? 'text-white' : 'text-un-purple-light'
          }`}
        >
          {item}
        </span>
        <span className="font-mono text-xs text-un-teal">//</span>
      </span>
    ));

  return (
    <div className="py-5 overflow-hidden border-t border-un-border bg-un-bg-card">
      <div className="flex animate-marquee whitespace-nowrap">
        <div className="flex items-center" aria-hidden="true">
          {renderTrack('a')}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack('b')}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack('c')}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack('d')}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
