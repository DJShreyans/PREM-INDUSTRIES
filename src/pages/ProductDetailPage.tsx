import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  FileDown,
  MessageCircle,
  Package,
  Plus,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import { CATEGORIES, getProductBySlug, PRODUCTS } from '../data/catalog';
import { COMPANY_INFO } from '../data/siteContent';
import { useInquiryBasket } from '../context/InquiryBasketContext';
import { ProductCard } from '../components/ProductCard';
import { RfqForm } from '../components/RfqForm';

export const ProductDetailPage: React.FC = () => {
  const { productSlug } = useParams<{ productSlug: string }>();
  const product = productSlug ? getProductBySlug(productSlug) : undefined;
  const { addItem, removeItem, hasItem } = useInquiryBasket();

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#062755]">Product Not Found</h1>
        <Link to="/products" className="text-sm font-bold text-[#C38C31] underline">
          Return to Product Catalog
        </Link>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.slug === product.category);
  const inBasket = hasItem(product.slug);
  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && (p.category === product.category || p.featured)
  ).slice(0, 3);

  const waHref = `https://wa.me/${COMPANY_INFO.whatsappPrimary}?text=${encodeURIComponent(
    `Hello Prem Industries, please share current export/wholesale pricing and specs for: ${product.name}`
  )}`;

  return (
    <div className="bg-[#FDFDFD]">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-1.5 text-xs text-[#5E708C]">
          <Link to="/" className="hover:text-[#062755]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-[#062755]">
            Products
          </Link>
          {category && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to={`/products/${category.slug}`} className="hover:text-[#062755]">
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#062755]">{product.name}</span>
        </div>
      </div>

      {/* Product Top Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#F4F6F9] shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
          <p className="text-[11px] text-[#64748B] mt-2">
            Prototype product visual • Final shipment grading &amp; packaging photos provided with
            batch documentation.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="inline-block px-2.5 py-1 rounded bg-[#062755] text-white text-[11px] font-bold uppercase tracking-wider mb-2">
              {category?.name}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#062755]">{product.name}</h1>
            <div className="text-sm font-medium text-[#5E708C] mt-1">{product.botanicalOrType}</div>
          </div>

          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {product.shortSummary}
          </p>

          {/* Key Trade Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg p-4 text-xs">
            <div>
              <span className="text-[#5E708C] block">Origin</span>
              <span className="font-bold text-[#062755]">{product.origin}</span>
            </div>
            <div>
              <span className="text-[#5E708C] block">HS Code</span>
              <span className="font-bold text-[#062755] tabular-nums">{product.hsCode}</span>
            </div>
            <div>
              <span className="text-[#5E708C] block">Export MOQ</span>
              <span className="font-bold text-[#062755]">{product.moqExport}</span>
            </div>
            <div>
              <span className="text-[#5E708C] block">Domestic Wholesale MOQ</span>
              <span className="font-bold text-[#062755]">{product.moqDomestic}</span>
            </div>
            <div>
              <span className="text-[#5E708C] block">Loading Ports</span>
              <span className="font-bold text-[#062755]">{product.ports}</span>
            </div>
            <div>
              <span className="text-[#5E708C] block">Availability</span>
              <span className="font-bold text-[#2E5A36]">{product.availability}</span>
            </div>
          </div>

          {/* Available Grades */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#5E708C] mb-2">
              Available Grades &amp; Varieties
            </div>
            <div className="flex flex-wrap gap-2">
              {product.grades.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 rounded bg-[#F8F5EE] border border-[#E1CCA4] text-xs font-semibold text-[#062755]"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 pt-2">
            <a
              href="#product-rfq"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm transition-colors"
            >
              Request Quote for This Product
            </a>
            <button
              type="button"
              onClick={() =>
                inBasket
                  ? removeItem(product.slug)
                  : addItem({
                      slug: product.slug,
                      name: product.name,
                      category: product.category,
                      defaultPackaging: product.packaging[0],
                    })
              }
              className={`inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-md border text-sm font-bold transition-colors ${
                inBasket
                  ? 'bg-[#2E5A36] border-[#2E5A36] text-white'
                  : 'border-[#062755] text-[#062755] hover:bg-[#F4F6F9]'
              }`}
            >
              {inBasket ? (
                <>
                  <Check className="w-4 h-4" /> Added to Inquiry Basket
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> Add to Inquiry Basket
                </>
              )}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-md bg-[#2E5A36] hover:bg-[#23472a] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-[#CBD5E1] text-[#062755] hover:bg-[#F4F6F9] text-sm font-medium"
            >
              <FileDown className="w-4 h-4" /> Print / Save Spec PDF
            </button>
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-xl font-bold text-[#062755] mb-4">Technical Specifications</h2>
        <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#062755] text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-3.5 sm:px-5 py-3.5 w-2/5 sm:w-1/3">Parameter</th>
                <th className="px-3.5 sm:px-5 py-3.5">Specification (Confirm Final Batch Tolerance)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {product.specs.map((row, i) => (
                <tr key={row.parameter} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F9]'}>
                  <td className="px-3.5 sm:px-5 py-3 font-semibold text-[#062755]">{row.parameter}</td>
                  <td className="px-3.5 sm:px-5 py-3 text-[#334155] tabular-nums">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Packaging, Logistics & Certifications */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#062755]">
            <Package className="w-4 h-4 text-[#C38C31]" /> Packaging Options
          </div>
          <ul className="space-y-1.5 text-sm text-[#334155] list-disc pl-4">
            {product.packaging.map((pack) => (
              <li key={pack}>{pack}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#062755]">
            <Ship className="w-4 h-4 text-[#C38C31]" /> Shipping &amp; Incoterms
          </div>
          <div className="text-sm text-[#334155] space-y-1.5">
            <p>
              <strong>Ports:</strong> {product.ports}
            </p>
            <p>
              <strong>Incoterms:</strong> {product.incoterms}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#062755]">
            <ShieldCheck className="w-4 h-4 text-[#C38C31]" /> Quality &amp; Documentation
          </div>
          <p className="text-sm text-[#334155]">{product.certifications}</p>
        </div>
      </section>

      {/* Direct Product RFQ Section */}
      <section id="product-rfq" className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-14 mt-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-[#062755] mb-2">
            Request Quote for {product.name}
          </h2>
          <p className="text-sm text-[#475569] mb-6">
            Specify your required grade, bag size, quantity, and destination port or Indian city.
          </p>
          <RfqForm preselectedProductSlug={product.slug} />
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="text-xl font-bold text-[#062755] mb-6">Related Commodities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
