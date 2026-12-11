import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Globe,
  Handshake,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { COMPANY_INFO, QUALITY_STEPS } from '../data/siteContent';
import { ProductCard } from '../components/ProductCard';
import { RfqForm } from '../components/RfqForm';

export const HomePage: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#FDFDFD] via-[#F4F6F9] to-[#F8F5EE] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#062755]/5 border border-[#062755]/15 text-xs font-bold uppercase tracking-wider text-[#062755]">
              <Globe className="w-3.5 h-3.5 text-[#C38C31]" />
              Manufacturing • Trading • Export-Import • Grain Wholesale
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#062755] leading-[1.15] tracking-tight">
              Connecting Quality Indian Agro Commodities with Global Markets
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-2xl">
              Based in Vansda, Gujarat, <strong>Prem Industries</strong> supplies graded food
              grains, pulses, spices, and animal feed ingredients to international importers, feed
              mills, and domestic wholesalers—built on trust, transparency, and competitive pricing.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm tracking-wide transition-colors shadow-sm"
              >
                Request a Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border-2 border-[#062755] text-[#062755] hover:bg-[#062755] hover:text-white font-bold text-sm transition-colors"
              >
                Explore Product Range
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5E708C] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C38C31]" /> Vansda, Gujarat, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36]" /> Export Container &amp; Domestic
                Truckload Supply
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden shadow-xl border border-[#E2E8F0] bg-white">
              <img
                src="/images/hero-warehouse.webp"
                alt="Prem Industries Indian Agricultural Commodity Warehouse & Grain Inspection"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="bg-[#062755] text-white px-5 py-3.5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#CDA45D] font-bold">
                    Beyond Borders
                  </div>
                  <div className="text-sm font-semibold">
                    Quality-Conscious Procurement from Gujarat
                  </div>
                </div>
                <Link
                  to="/gallery"
                  className="text-xs font-semibold text-[#E1CCA4] hover:text-white shrink-0 underline"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & COMPLIANCE STRIP */}
      <section className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPANY_INFO.compliancePlaceholders.map((badge) => (
            <div
              key={badge.label}
              className="bg-white border border-[#E2E8F0] rounded-md px-4 py-3 flex items-center gap-3"
            >
              <ShieldCheck className="w-5 h-5 text-[#C38C31] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E708C]">
                  {badge.label}
                </div>
                <div className="text-xs font-semibold text-[#062755] truncate">{badge.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 5 PRODUCT CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C38C31] mb-1">
              Core Commodity Divisions
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062755]">
              Our Five Agricultural Product Verticals
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#062755] hover:text-[#C38C31]"
          >
            View Complete Product Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products/${cat.slug}`}
              className="group bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col hover:shadow-lg transition-all hover:border-[#C38C31]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F4F6F9]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-[#062755] group-hover:text-[#C38C31] mb-1.5">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed mb-3 flex-1">{cat.shortDesc}</p>
                <span className="text-xs font-bold text-[#062755] inline-flex items-center gap-1">
                  Explore <ArrowRight className="w-3.5 h-3.5 text-[#C38C31]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED EXPORT & WHOLESALE COMMODITIES */}
      <section className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#C38C31] mb-1">
                Priority Export &amp; Wholesale Lines
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#062755]">
                Featured Commodities Ready for Quote
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                Click any commodity for technical specifications, packaging, and MOQ, or add
                multiple items to your RFQ Basket.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#062755] text-white text-xs font-bold hover:bg-[#2F496E] transition-colors shrink-0"
            >
              Browse All Commodities
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT SNAPSHOT & WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="text-xs font-bold uppercase tracking-wider text-[#C38C31]">
            About Prem Industries
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#062755]">
            A Trusted Bridge Between Indian Producers and Global Buyers
          </h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {COMPANY_INFO.aboutUs}
          </p>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {COMPANY_INFO.aboutApproach}
          </p>
          <div className="bg-[#F8F5EE] border-l-4 border-[#C38C31] p-4 rounded-r-md">
            <div className="text-xs font-bold uppercase tracking-wider text-[#062755] mb-1">
              Our Vision
            </div>
            <p className="text-sm font-serif italic text-[#1A2433]">{COMPANY_INFO.vision}</p>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#062755] hover:text-[#C38C31]"
          >
            Read Full Company Profile, Mission &amp; Gujarat Advantage{' '}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {COMPANY_INFO.whyChooseUs.map((item, idx) => {
            const icons = [Compass, Award, Handshake, ShieldCheck, Globe];
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.title}
                className={`p-5 rounded-lg border border-[#E2E8F0] bg-white shadow-xs ${
                  idx === 4 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-md bg-[#F4F6F9] text-[#C38C31] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#062755] mb-1.5">{item.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. DUAL MARKET SPLIT (EXPORT VS DOMESTIC) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#062755] text-white rounded-lg p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CDA45D]">
                <PackageCheck className="w-4 h-4" /> International Trade
              </div>
              <h3 className="text-2xl font-bold text-white">
                Global Export &amp; Import Operations
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Supporting importers, food processors, and feed mills across the Middle East,
                Africa, Southeast Asia, and Europe with FOB/CIF container loads, customized export
                bagging, and complete trade documentation.
              </p>
            </div>
            <Link
              to="/export-services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#CDA45D] hover:text-white"
            >
              Explore Export Services &amp; Logistics <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#F8F5EE] border border-[#E1CCA4] rounded-lg p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2E5A36]">
                <Truck className="w-4 h-4" /> Pan-India Supply
              </div>
              <h3 className="text-2xl font-bold text-[#062755]">
                Domestic Grain Wholesale &amp; Trading
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed">
                Serving domestic wholesalers, regional traders, and commercial mills across India
                from our Vansda, Gujarat facility with mandi-aligned bulk rates, consistent
                grading, and GST-compliant dispatch.
              </p>
            </div>
            <Link
              to="/domestic-wholesale"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#062755] hover:text-[#C38C31]"
            >
              View Domestic Wholesale Terms <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. 4-STEP QUALITY PROCESS */}
      <section className="bg-[#F4F6F9] border-t border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C38C31] mb-1">
              Quality-Conscious Procurement
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062755]">
              How Every Shipment Is Sourced &amp; Verified
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUALITY_STEPS.map((q) => (
              <div key={q.step} className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                <div className="text-2xl font-extrabold text-[#C38C31] mb-2 tabular-nums">
                  {q.step}
                </div>
                <h3 className="text-base font-bold text-[#062755] mb-2">{q.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{q.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. QUICK RFQ CONVERSION BAND */}
      <section className="bg-[#062755] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center text-white mb-10 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D]">
              Direct B2B Trade Desk
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to Source Bulk Agro Commodities from India?
            </h2>
            <p className="text-sm text-[#CBD5E1]">
              Submit your multi-product inquiry below or connect directly on WhatsApp (
              {COMPANY_INFO.phones[0].display}).
            </p>
          </div>
          <RfqForm compact />
        </div>
      </section>
    </div>
  );
};
