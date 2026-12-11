import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

export const QuickContactBar: React.FC = () => {
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappPrimary}?text=${encodeURIComponent(
    'Hello Prem Industries, I would like to inquire about bulk commodity supply / export pricing.'
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Pill */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#2E5A36] hover:bg-[#23472a] text-white font-semibold text-sm shadow-lg border border-white/20 transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="w-5 h-5" />
          <span>WhatsApp Trade Desk</span>
        </a>
      </div>

      {/* Mobile Sticky Conversion Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] shadow-[0_-4px_16px_rgba(6,39,85,0.08)] grid grid-cols-3 divide-x divide-[#E2E8F0] pb-[env(safe-area-inset-bottom)]">
        <a
          href={`tel:${COMPANY_INFO.phones[0].raw}`}
          className="py-3 flex flex-col items-center justify-center gap-1 text-xs font-semibold text-[#062755]"
        >
          <Phone className="w-4 h-4 text-[#C38C31]" />
          Call Desk
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3 flex flex-col items-center justify-center gap-1 text-xs font-semibold text-[#2E5A36]"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <Link
          to="/contact"
          className="py-3 flex flex-col items-center justify-center gap-1 text-xs font-bold bg-[#C38C31] text-[#062755]"
        >
          <FileText className="w-4 h-4" />
          Get Quote
        </Link>
      </div>
    </>
  );
};
