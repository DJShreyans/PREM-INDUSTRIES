import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, EXPORT_DOCUMENTS, QUALITY_STEPS } from '../data/siteContent';

export const QualityPage: React.FC = () => {
  return (
    <div className="bg-[#FDFDFD]">
      <section className="bg-[#062755] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D] mb-2">
            Quality &amp; Sourcing
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Quality-Conscious Procurement &amp; Shipment Verification
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-3 max-w-2xl">
            Every order undergoes structured sourcing, cleaning, moisture/purity checks, and export
            documentation verification.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        {/* 4-Stage Workflow */}
        <div>
          <h2 className="text-2xl font-bold text-[#062755] mb-6">
            4-Stage Sourcing &amp; Quality Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {QUALITY_STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-white border border-[#E2E8F0] rounded-lg p-6 shadow-xs"
              >
                <div className="text-2xl font-extrabold text-[#C38C31] mb-2 tabular-nums">
                  {s.step}
                </div>
                <h3 className="text-base font-bold text-[#062755] mb-2">{s.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Export Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#062755]">
              <ShieldCheck className="w-5 h-5 text-[#C38C31]" /> Registrations &amp; Certifications
            </div>
            <p className="text-xs text-[#5E708C]">
              Placeholder slots reserved for official registration numbers upon final launch:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COMPANY_INFO.compliancePlaceholders.map((c) => (
                <div key={c.label} className="bg-white border border-[#E2E8F0] rounded p-3.5">
                  <div className="text-xs font-bold text-[#5E708C] uppercase">{c.label}</div>
                  <div className="text-sm font-semibold text-[#062755] mt-1">{c.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#062755]">
              <FileCheck2 className="w-5 h-5 text-[#C38C31]" /> Standard Export Document Set
            </div>
            <ul className="space-y-2.5">
              {EXPORT_DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-center gap-2.5 text-sm text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#062755] hover:text-[#C38C31]"
              >
                Request Pre-Shipment Inspection or Sample <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
