import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { CATEGORIES } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#062755] text-[#FDFDFD] pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <div className="inline-block bg-[#FDFDFD] px-3.5 py-2 rounded-md">
            <img
              src="/images/prem-logo.png"
              alt="Prem Industries"
              className="h-11 w-auto object-contain"
            />
          </div>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Gujarat-based manufacturing, trading, export-import and wholesale grain company
            connecting quality Indian agro commodities with domestic and global markets.
          </p>
          <p className="text-xs italic font-serif text-[#E1CCA4]">“{COMPANY_INFO.tagline}”</p>
        </div>

        {/* Col 2: Commodities */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#CDA45D] mb-4">
            Product Verticals
          </h4>
          <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/products/${cat.slug}`}
                  className="hover:text-[#CDA45D] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Trade & Company */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#CDA45D] mb-4">
            Company &amp; Trade
          </h4>
          <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
            <li>
              <Link to="/about" className="hover:text-[#CDA45D] transition-colors">
                About Prem Industries
              </Link>
            </li>
            <li>
              <Link to="/quality-sourcing" className="hover:text-[#CDA45D] transition-colors">
                Quality &amp; Sourcing
              </Link>
            </li>
            <li>
              <Link to="/export-services" className="hover:text-[#CDA45D] transition-colors">
                Export Services &amp; Logistics
              </Link>
            </li>
            <li>
              <Link to="/domestic-wholesale" className="hover:text-[#CDA45D] transition-colors">
                Domestic Wholesale
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-[#CDA45D] transition-colors">
                Facility &amp; Operations Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#CDA45D] transition-colors">
                Request a Quote (RFQ)
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Address & Contact */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#CDA45D] mb-4">
            Headquarters &amp; Trade Desk
          </h4>
          <ul className="space-y-3 text-sm text-[#E2E8F0]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C38C31] shrink-0 mt-1" />
              <span>{COMPANY_INFO.address.full}</span>
            </li>
            {COMPANY_INFO.phones.map((p) => (
              <li key={p.raw} className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C38C31] shrink-0" />
                <a
                  href={`tel:${p.raw}`}
                  className="hover:text-[#CDA45D] transition-colors tabular-nums"
                >
                  {p.display}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C38C31] shrink-0" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-[#CDA45D] transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </li>
          </ul>
          <div className="mt-4 pt-4 border-t border-white/15 text-xs text-[#95A0B1] space-y-1">
            <div>IEC: [PLACEHOLDER] • GSTIN: [PLACEHOLDER]</div>
            <div>APEDA / FSSAI: [PLACEHOLDER]</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#95A0B1]">
          <div>© {new Date().getFullYear()} Prem Industries. All rights reserved.</div>
          <div>Interactive B2B Prototype • Specifications marked [PLACEHOLDER] pending final sign-off</div>
        </div>
      </div>
    </footer>
  );
};
