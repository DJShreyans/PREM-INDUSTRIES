import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, CategorySlug, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export const ProductsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch =
        selectedCategory === 'all' ||
        p.category === selectedCategory ||
        p.secondaryCategory === selectedCategory;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.botanicalOrType.toLowerCase().includes(q) ||
        p.shortSummary.toLowerCase().includes(q) ||
        p.grades.some((g) => g.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div className="bg-[#FDFDFD] min-h-screen">
      <section className="bg-[#062755] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D] mb-2">
            Commodity Catalog
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Agricultural Commodities &amp; Bulk Grain Portfolio
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-2 max-w-2xl">
            Filter by commodity division or search by product name, grade, or specification. Add
            multiple items to your Inquiry Basket for a consolidated quote.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Search & Category Filter Bar */}
        <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#5E708C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commodities (e.g., Bajra, Rice, Chickpeas, Maize, Red Chillies, Turmeric, Cumin)..."
                className="w-full h-11 pl-10 pr-4 rounded-md border border-[#CBD5E1] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
              />
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 h-11 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm shrink-0"
            >
              Custom Sourcing RFQ
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <SlidersHorizontal className="w-4 h-4 text-[#5E708C] shrink-0 mr-1" />
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#062755] text-white'
                  : 'bg-white border border-[#CBD5E1] text-[#062755] hover:border-[#062755]'
              }`}
            >
              All Categories ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#062755] text-white'
                    : 'bg-white border border-[#CBD5E1] text-[#062755] hover:border-[#062755]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-[#CBD5E1] rounded-lg">
            <p className="text-base font-semibold text-[#062755] mb-2">
              No listed commodities matched “{query}”.
            </p>
            <p className="text-sm text-[#475569] mb-4">
              We actively procure custom Indian agricultural commodities across Gujarat and India.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#C38C31] text-[#062755] font-bold text-sm"
            >
              Submit Custom Commodity Inquiry
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
