import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Target } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FDFDFD]">
      {/* Page Hero */}
      <section className="bg-[#062755] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D] mb-2">
            About Prem Industries
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white max-w-3xl">
            Connecting Quality Indian Agro Products with Markets Worldwide
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-3 max-w-2xl">
            {COMPANY_INFO.type} • Vansda, Gujarat, India
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#062755]">Who We Are</h2>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {COMPANY_INFO.aboutUs}
          </p>
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
            {COMPANY_INFO.aboutApproach}
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-md bg-[#F4F6F9] border border-[#E2E8F0]">
              <div className="text-xs font-bold uppercase text-[#5E708C]">Established</div>
              <div className="text-sm font-bold text-[#062755] mt-1">[PLACEHOLDER: Year]</div>
            </div>
            <div className="p-4 rounded-md bg-[#F4F6F9] border border-[#E2E8F0]">
              <div className="text-xs font-bold uppercase text-[#5E708C]">Primary Base</div>
              <div className="text-sm font-bold text-[#062755] mt-1">Vansda, Gujarat</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <img
            src="/images/hero-warehouse.webp"
            alt="Prem Industries Facility"
            className="w-full rounded-lg shadow-lg border border-[#E2E8F0] object-cover aspect-[4/3]"
          />
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 space-y-4">
            <div className="w-10 h-10 rounded-md bg-[#062755] text-[#CDA45D] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-[#062755]">Our Vision</h3>
            <p className="text-base font-serif italic text-[#1A2433] leading-relaxed">
              “{COMPANY_INFO.vision}”
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 space-y-4">
            <div className="w-10 h-10 rounded-md bg-[#C38C31] text-[#062755] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-[#062755]">Our Mission</h3>
            <ul className="space-y-2.5">
              {COMPANY_INFO.mission.map((m) => (
                <li key={m} className="flex items-start gap-2.5 text-sm text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Gujarat Advantage & Address */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#062755] text-white rounded-lg p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CDA45D]">
              <MapPin className="w-4 h-4" /> Strategic Gujarat Location
            </div>
            <h2 className="text-2xl font-bold text-white">
              Operating from Vansda, South Gujarat
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Registered Operations Hub: <strong>{COMPANY_INFO.address.full}</strong>. Situated
              along the Vansda-Waghai Highway with efficient road connectivity to Western India’s
              agricultural mandis and major deep-water export ports{' '}
              <span className="text-[#E1CCA4]">
                ([PLACEHOLDER: Hazira / Nhava Sheva / Mundra / Kandla distances])
              </span>
              .
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm"
            >
              Connect With Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
