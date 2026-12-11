import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { CATEGORIES, CategorySlug, getProductsByCategory } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export const CategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = CATEGORIES.find((c) => c.slug === categorySlug);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#062755]">Category Not Found</h1>
        <Link to="/products" className="text-sm font-bold text-[#C38C31] underline">
          Return to All Products
        </Link>
      </div>
    );
  }

  const products = getProductsByCategory(category.slug as CategorySlug);

  return (
    <div className="bg-[#FDFDFD]">
      <section className="bg-[#062755] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs text-[#CBD5E1] mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="hover:text-white">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#CDA45D] font-semibold">{category.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {category.name} — Exporter &amp; Wholesale Supplier
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-3 max-w-3xl">
            {category.longDesc}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <div className="bg-[#F8F5EE] border border-[#E1CCA4] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#062755]">
              Need a specific grade or custom variety in {category.name}?
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Share your target purity, moisture, bag size, and port/city—our sourcing desk can
              procure custom Indian agro specifications on request.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm shrink-0"
          >
            Request Custom Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
