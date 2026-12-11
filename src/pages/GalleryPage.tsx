import React, { useState } from 'react';
import { PRODUCTS } from '../data/catalog';

const GALLERY_ITEMS = [
  {
    src: '/images/hero-warehouse.webp',
    category: 'Facility & Sacks',
    caption: 'Gujarat commodity inspection table & stacked PP/jute export bags [Prototype Visual]',
  },
  ...PRODUCTS.slice(0, 7).map((p) => ({
    src: p.image,
    category: 'Graded Commodities',
    caption: `${p.name} — Graded commodity inspection sample [Prototype Visual]`,
  })),
];

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Facility & Sacks' | 'Graded Commodities'>('All');

  const visible =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <div className="bg-[#FDFDFD]">
      <section className="bg-[#062755] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D] mb-2">
            Visual Proof
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Facility, Commodities &amp; Operations Gallery
          </h1>
          <p className="text-sm text-[#CBD5E1] mt-2 max-w-2xl">
            Prototype showcase—replace with real photography from Plot No. 1, Vansda-Waghai
            Highway, Moti Bhamti, Vansda, Gujarat prior to launch.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Facility & Sacks', 'Graded Commodities'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-md text-xs font-bold transition-colors ${
                filter === tab
                  ? 'bg-[#062755] text-white'
                  : 'bg-[#F4F6F9] text-[#062755] hover:bg-[#E2E8F0]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item, idx) => (
            <div
              key={`${item.caption}-${idx}`}
              className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden shadow-xs"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C38C31]">
                  {item.category}
                </span>
                <p className="text-xs font-medium text-[#062755] mt-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
