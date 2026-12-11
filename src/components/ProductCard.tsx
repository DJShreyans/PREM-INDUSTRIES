import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus, ArrowRight } from 'lucide-react';
import { Product } from '../data/catalog';
import { useInquiryBasket } from '../context/InquiryBasketContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, removeItem, hasItem } = useInquiryBasket();
  const inBasket = hasItem(product.slug);

  const toggleBasket = () => {
    if (inBasket) {
      removeItem(product.slug);
    } else {
      addItem({
        slug: product.slug,
        name: product.name,
        category: product.category,
        defaultPackaging: product.packaging[0],
      });
    }
  };

  return (
    <div className="group bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_8px_24px_rgba(6,39,85,0.08)] hover:border-t-[3px] hover:border-t-[#C38C31]">
      <Link
        to={`/products/${product.category}/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-[#F4F6F9]"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#062755]/90 text-white text-[11px] font-semibold uppercase tracking-wider">
          {product.category.replace(/-/g, ' ')}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs font-medium text-[#5E708C] mb-1">{product.botanicalOrType}</div>
        <Link to={`/products/${product.category}/${product.slug}`}>
          <h3 className="text-lg font-bold text-[#062755] group-hover:text-[#C38C31] transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-[#475569] leading-relaxed mb-4 line-clamp-2">
          {product.shortSummary}
        </p>

        {/* Mini Spec Highlights */}
        <div className="bg-[#F4F6F9] rounded-md p-3 mb-4 space-y-1.5 text-xs">
          <div className="flex justify-between gap-2">
            <span className="text-[#5E708C] shrink-0">Grades:</span>
            <span className="font-medium text-[#062755] text-right truncate">
              {product.grades[0]}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#5E708C] shrink-0">Export MOQ:</span>
            <span className="font-medium text-[#062755] text-right truncate">
              {product.moqExport}
            </span>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <Link
            to={`/products/${product.category}/${product.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[#062755] text-[#062755] hover:bg-[#062755] hover:text-white text-xs font-semibold transition-colors"
          >
            View Specs <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={toggleBasket}
            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-md text-xs font-bold transition-colors ${
              inBasket
                ? 'bg-[#2E5A36] text-white'
                : 'bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755]'
            }`}
          >
            {inBasket ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" /> Quote
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
