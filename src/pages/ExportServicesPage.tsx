import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Ship } from 'lucide-react';

export const ExportServicesPage: React.FC = () => {
  const regions = [
    { name: 'Middle East & GCC', detail: 'UAE, Saudi Arabia, Oman, Qatar, Kuwait, Bahrain' },
    { name: 'Africa', detail: 'East, West & North African import corridors' },
    { name: 'Southeast Asia', detail: 'Malaysia, Vietnam, Indonesia, Thailand, Sri Lanka' },
    { name: 'Europe & Global', detail: 'Strict MRL/Aflatoxin compliance specs [PLACEHOLDER]' },
  ];

  const steps = [
    '1. RFQ & Spec Match',
    '2. Proforma Invoice & Contract',
    '3. Procurement & Lab/SGS Check',
    '4. Export Packing & Stuffing',
    '5. Customs Clearance & B/L',
  ];

  return (
    <div className="bg-[#FDFDFD]">
      <section className="bg-[#062755] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D] mb-2">
            Export Services &amp; Logistics
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Seamless Export-Import Operations from India to Global Ports
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-3 max-w-2xl">
            Containerized FCL/LCL shipping, customized export bagging, and reliable port execution
            from Western India.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        {/* Target Regions */}
        <div>
          <h2 className="text-2xl font-bold text-[#062755] mb-6 flex items-center gap-2">
            <Globe2 className="w-6 h-6 text-[#C38C31]" /> Global Markets Served
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {regions.map((r) => (
              <div key={r.name} className="bg-white border border-[#E2E8F0] rounded-lg p-5">
                <h3 className="text-base font-bold text-[#062755] mb-1.5">{r.name}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Terms Table */}
        <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#062755] mb-4 flex items-center gap-2">
            <Ship className="w-5 h-5 text-[#C38C31]" /> Trade Terms &amp; Container Logistics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white p-4 rounded border border-[#E2E8F0]">
              <strong className="text-[#062755] block mb-1">Supported Incoterms</strong>
              <span className="text-[#334155]">FOB, CIF, CNF / CFR, EXW [PLACEHOLDER]</span>
            </div>
            <div className="bg-white p-4 rounded border border-[#E2E8F0]">
              <strong className="text-[#062755] block mb-1">Container Capacities</strong>
              <span className="text-[#334155]">
                20ft FCL / 40ft FCL / LCL &amp; Mixed Containers [PLACEHOLDER]
              </span>
            </div>
            <div className="bg-white p-4 rounded border border-[#E2E8F0]">
              <strong className="text-[#062755] block mb-1">Indian Loading Ports</strong>
              <span className="text-[#334155]">
                [PLACEHOLDER: Hazira, Nhava Sheva (JNPT), Mundra, Kandla]
              </span>
            </div>
            <div className="bg-white p-4 rounded border border-[#E2E8F0]">
              <strong className="text-[#062755] block mb-1">Payment Terms</strong>
              <span className="text-[#334155]">
                [PLACEHOLDER: Irrevocable L/C, Advance TT / Balance against BL]
              </span>
            </div>
          </div>
        </div>

        {/* Execution Steps */}
        <div>
          <h2 className="text-xl font-bold text-[#062755] mb-4">Order Execution Timeline</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {steps.map((s) => (
              <div
                key={s}
                className="bg-white border border-[#E2E8F0] rounded-md p-4 text-xs font-bold text-[#062755] text-center"
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm"
          >
            Request FOB / CIF Export Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
