import React from 'react';
import { Phone, Truck, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { RfqForm } from '../components/RfqForm';

export const DomesticWholesalePage: React.FC = () => {
  return (
    <div className="bg-[#FDFDFD]">
      <section className="bg-[#F8F5EE] border-b border-[#E1CCA4] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2E5A36] mb-2">
            <Truck className="w-4 h-4" /> Domestic India Wholesale
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#062755]">
            Wholesale Grain &amp; Agro Commodity Supply Across India
          </h1>
          <p className="text-sm sm:text-base text-[#334155] mt-3 max-w-2xl">
            Competitive mandi-aligned bulk pricing, consistent grading, and road dispatch from
            Vansda, Gujarat for domestic wholesalers, regional traders, and feed/food mills.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#062755]">Domestic Wholesale Terms</h2>
            <ul className="space-y-3 text-sm text-[#334155]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                <span>
                  <strong>Core Wholesale Range:</strong> Bajra, Rice, Chickpeas, Maize, Red
                  Chillies, Turmeric, Cumin Seeds &amp; Feed Raw Materials.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                <span>
                  <strong>Minimum Order:</strong> [PLACEHOLDER: Tonnage / Truckload norms]
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                <span>
                  <strong>Billing &amp; Compliance:</strong> GST-compliant invoicing (GSTIN:{' '}
                  [PLACEHOLDER]).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                <span>
                  <strong>Dispatch Hub:</strong> {COMPANY_INFO.address.full}
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-[#062755] text-white rounded-lg p-6 space-y-3">
            <h3 className="text-base font-bold text-[#CDA45D]">Direct Domestic Sales Desk</h3>
            <p className="text-xs text-[#CBD5E1]">
              Call directly for daily mandi rates and truckload availability:
            </p>
            {COMPANY_INFO.phones.map((p) => (
              <a
                key={p.raw}
                href={`tel:${p.raw}`}
                className="flex items-center gap-2 text-sm font-bold text-white hover:text-[#CDA45D] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C38C31]" /> {p.display}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <RfqForm defaultMode="domestic" />
        </div>
      </section>
    </div>
  );
};
