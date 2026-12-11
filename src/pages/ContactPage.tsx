import React from 'react';
import { Mail, MapPin, MessageCircle, Phone, ShoppingBag, Trash2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { RfqForm } from '../components/RfqForm';
import { useInquiryBasket } from '../context/InquiryBasketContext';

export const ContactPage: React.FC = () => {
  const { items, removeItem, clearBasket } = useInquiryBasket();

  const waHref = `https://wa.me/${COMPANY_INFO.whatsappPrimary}?text=${encodeURIComponent(
    'Hello Prem Industries, I would like to request a quote.'
  )}`;

  return (
    <div className="bg-[#FDFDFD]">
      <section className="bg-[#062755] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D] mb-2">
            Trade Desk &amp; RFQ
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Request a Quote or Connect With Our Trade Desk
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-2 max-w-2xl">
            Serving international importers, food/feed processors, and domestic Indian wholesalers
            from Vansda, Gujarat.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Direct Contact Info (Top on Mobile) */}
        <div className="lg:col-span-4 lg:order-2 space-y-6">
          {items.length > 0 && (
            <div className="bg-[#F8F5EE] border border-[#E1CCA4] rounded-lg p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#062755]">
                  <ShoppingBag className="w-4 h-4 text-[#C38C31]" /> Inquiry Basket ({items.length})
                </div>
                <button
                  type="button"
                  onClick={clearBasket}
                  className="text-xs text-[#5E708C] hover:text-[#B91C1C]"
                >
                  Clear All
                </button>
              </div>
              <ul className="space-y-2 text-xs">
                {items.map((item) => (
                  <li
                    key={item.slug}
                    className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded border border-[#E2E8F0]"
                  >
                    <span className="font-semibold text-[#062755] truncate">{item.name}</span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="text-[#95A0B1] hover:text-[#B91C1C]"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-[#5E708C]">
                Pre-loaded into your RFQ form automatically.
              </p>
            </div>
          )}

          <div className="bg-[#062755] text-white rounded-lg p-6 space-y-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#CDA45D]">
                Direct Trade Desk
              </div>
              <h2 className="text-xl font-bold text-white mt-1">{COMPANY_INFO.name}</h2>
            </div>

            <div className="space-y-4 text-sm text-[#E2E8F0]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C38C31] shrink-0 mt-1" />
                <span>{COMPANY_INFO.address.full}</span>
              </div>

              {COMPANY_INFO.phones.map((p) => (
                <div key={p.raw} className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C38C31] shrink-0" />
                  <a href={`tel:${p.raw}`} className="hover:text-[#CDA45D] tabular-nums font-medium">
                    {p.display}
                  </a>
                </div>
              ))}

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C38C31] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#CDA45D] break-all font-medium"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#2E5A36] hover:bg-[#23472a] text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp Now
            </a>
          </div>

          <div className="bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg p-5 text-xs text-[#475569] space-y-1.5">
            <div className="font-bold text-[#062755] uppercase tracking-wider">
              Business Hours &amp; SLA
            </div>
            <p>Monday – Saturday: [PLACEHOLDER: 09:30 AM – 06:30 PM IST]</p>
            <p>Typical RFQ Turnaround: [PLACEHOLDER: Within 24 Business Hours]</p>
          </div>
        </div>

        {/* Right: Multi-Product RFQ Form */}
        <div className="lg:col-span-8 lg:order-1">
          <RfqForm />
        </div>
      </section>
    </div>
  );
};
