import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Plus, Trash2, Send } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { COMPANY_INFO } from '../data/siteContent';
import { useInquiryBasket } from '../context/InquiryBasketContext';

interface RfqLine {
  id: string;
  category: string;
  productName: string;
  grade: string;
  quantity: string;
  unit: string;
  packaging: string;
  incoterms: string;
}

interface RfqFormProps {
  preselectedProductSlug?: string;
  defaultMode?: 'export' | 'domestic';
  compact?: boolean;
}

const createEmptyLine = (productSlug?: string): RfqLine => {
  const matched = productSlug ? PRODUCTS.find((p) => p.slug === productSlug) : undefined;
  return {
    id: Math.random().toString(36).slice(2, 9),
    category: matched ? matched.category : 'food-grains',
    productName: matched ? matched.name : '',
    grade: '',
    quantity: '',
    unit: 'MT',
    packaging: '50 kg PP Woven Bag',
    incoterms: 'FOB',
  };
};

export const RfqForm: React.FC<RfqFormProps> = ({
  preselectedProductSlug,
  defaultMode = 'export',
  compact = false,
}) => {
  const { items: basketItems, clearBasket } = useInquiryBasket();
  const [buyerMode, setBuyerMode] = useState<'export' | 'domestic'>(defaultMode);
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(defaultMode === 'domestic' ? 'India' : '');
  const [destination, setDestination] = useState('');
  const [notes, setNotes] = useState('');
  const [lines, setLines] = useState<RfqLine[]>(() => [createEmptyLine(preselectedProductSlug)]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (buyerMode === 'domestic') {
      setCountry('India');
    } else if (country === 'India') {
      setCountry('');
    }
  }, [buyerMode]);

  useEffect(() => {
    if (!preselectedProductSlug && basketItems.length > 0) {
      setLines(
        basketItems.map((b) => ({
          id: Math.random().toString(36).slice(2, 9),
          category: b.category,
          productName: b.name,
          grade: '',
          quantity: '',
          unit: buyerMode === 'export' ? 'MT' : 'MT',
          packaging: b.defaultPackaging || '50 kg PP Woven Bag',
          incoterms: 'FOB',
        }))
      );
    }
  }, [basketItems, preselectedProductSlug]);

  const updateLine = (id: string, field: keyof RfqLine, value: string) => {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  };

  const addLine = () => {
    if (lines.length >= 10) return;
    setLines((prev) => [...prev, createEmptyLine()]);
  };

  const removeLine = (id: string) => {
    if (lines.length <= 1) return;
    setLines((prev) => prev.filter((l) => l.id !== id));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!companyName.trim()) nextErrors.companyName = 'Company or business name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (phone.trim().length < 7) nextErrors.phone = 'Please enter a valid phone / WhatsApp number.';
    if (buyerMode === 'export' && !country.trim()) {
      nextErrors.country = 'Destination country is required for export quotes.';
    }
    if (!destination.trim()) {
      nextErrors.destination =
        buyerMode === 'export'
          ? 'Please enter target discharge port or city.'
          : 'Please enter delivery city / state in India.';
    }
    lines.forEach((l, idx) => {
      if (!l.productName.trim()) {
        nextErrors[`line_product_${idx}`] = 'Select or enter a product.';
      }
      if (!l.quantity.trim() || Number(l.quantity) <= 0) {
        nextErrors[`line_qty_${idx}`] = 'Enter a valid quantity.';
      }
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `PI-RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    if (!preselectedProductSlug && basketItems.length > 0) {
      clearBasket();
    }
  };

  if (submittedRef) {
    const productSummary = lines
      .map((l) => `${l.productName} (${l.quantity} ${l.unit}, ${l.packaging})`)
      .join('; ');
    const waText = encodeURIComponent(
      `Hello Prem Industries,\nI just submitted RFQ Ref: ${submittedRef}\nCompany: ${companyName}\nBuyer Type: ${
        buyerMode === 'export' ? `International Export (${country} - ${destination})` : `Domestic Wholesale (${destination})`
      }\nProducts: ${productSummary}`
    );

    return (
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#2E5A36]">
              RFQ Received (Prototype Confirmation)
            </div>
            <h3 className="text-2xl font-bold text-[#062755] mt-1">
              Thank You, {fullName}
            </h3>
            <p className="text-sm text-[#475569] mt-1">
              Reference ID: <span className="font-bold text-[#062755] tabular-nums">{submittedRef}</span>
            </p>
          </div>
        </div>

        <div className="bg-[#F4F6F9] rounded-md p-4 text-sm space-y-2 mb-6">
          <div>
            <span className="font-semibold text-[#062755]">Trade Route:</span>{' '}
            {buyerMode === 'export'
              ? `Export to ${destination}, ${country}`
              : `Domestic India Delivery — ${destination}`}
          </div>
          <div>
            <span className="font-semibold text-[#062755]">Requested Commodities:</span>
            <ul className="list-disc pl-5 mt-1 space-y-1 text-[#334155]">
              {lines.map((l) => (
                <li key={l.id}>
                  <strong>{l.productName}</strong> — {l.quantity} {l.unit} ({l.packaging}
                  {buyerMode === 'export' ? `, ${l.incoterms}` : ''})
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-[#64748B] pt-2">
            Note: In this interactive prototype, form submission is simulated client-side. Click below
            to send this exact quote summary directly to Prem Industries via WhatsApp or Email.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappPrimary}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#2E5A36] hover:bg-[#23472a] text-white font-semibold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Summary on WhatsApp
          </a>
          <a
            href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
              `RFQ ${submittedRef} - ${companyName}`
            )}&body=${waText}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#062755] text-[#062755] hover:bg-[#F4F6F9] font-semibold text-sm transition-colors"
          >
            Send via Email Client
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setLines([createEmptyLine(preselectedProductSlug)]);
            }}
            className="px-4 py-3 text-sm font-medium text-[#5E708C] hover:text-[#062755]"
          >
            Submit Another RFQ
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 shadow-sm space-y-6"
      noValidate
    >
      {/* Buyer Type Switch */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#5E708C] mb-2">
          Select Buyer Requirement Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setBuyerMode('export')}
            className={`py-3 px-4 rounded-md border text-sm font-semibold transition-all text-left ${
              buyerMode === 'export'
                ? 'bg-[#062755] text-white border-[#062755]'
                : 'bg-[#F4F6F9] text-[#062755] border-[#E2E8F0] hover:border-[#062755]'
            }`}
          >
            International Export Buyer
            <span className="block text-[11px] font-normal opacity-80">
              FOB / CIF / CNF Container Loads
            </span>
          </button>
          <button
            type="button"
            onClick={() => setBuyerMode('domestic')}
            className={`py-3 px-4 rounded-md border text-sm font-semibold transition-all text-left ${
              buyerMode === 'domestic'
                ? 'bg-[#062755] text-white border-[#062755]'
                : 'bg-[#F4F6F9] text-[#062755] border-[#E2E8F0] hover:border-[#062755]'
            }`}
          >
            Domestic India Wholesale
            <span className="block text-[11px] font-normal opacity-80">
              Bulk Grains / Truckload / GST Billing
            </span>
          </button>
        </div>
      </div>

      {/* Contact Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#062755] mb-1">
            Full Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Rajesh Patel / Ahmed Al-Mansoor"
            className="w-full h-11 px-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
          />
          {errors.fullName && <p className="text-xs text-[#B91C1C] mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#062755] mb-1">
            Company / Business Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., Al-Noor Commodities LLC"
            className="w-full h-11 px-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
          />
          {errors.companyName && (
            <p className="text-xs text-[#B91C1C] mt-1">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#062755] mb-1">
            Business Email <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.com"
            className="w-full h-11 px-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
          />
          {errors.email && <p className="text-xs text-[#B91C1C] mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#062755] mb-1">
            Phone / WhatsApp (with Country Code) <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 ... or +91 98..."
            className="w-full h-11 px-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
          />
          {errors.phone && <p className="text-xs text-[#B91C1C] mt-1">{errors.phone}</p>}
        </div>

        {buyerMode === 'export' && (
          <div>
            <label className="block text-sm font-medium text-[#062755] mb-1">
              Destination Country <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g., UAE, Kenya, Malaysia, Germany"
              className="w-full h-11 px-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
            />
            {errors.country && <p className="text-xs text-[#B91C1C] mt-1">{errors.country}</p>}
          </div>
        )}

        <div className={buyerMode === 'domestic' ? 'sm:col-span-2' : ''}>
          <label className="block text-sm font-medium text-[#062755] mb-1">
            {buyerMode === 'export' ? 'Destination Port / City' : 'Delivery City & State (India)'}{' '}
            <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder={
              buyerMode === 'export'
                ? 'e.g., Jebel Ali / Mombasa / Port Klang'
                : 'e.g., Surat, Gujarat / Mumbai, Maharashtra'
            }
            className="w-full h-11 px-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
          />
          {errors.destination && (
            <p className="text-xs text-[#B91C1C] mt-1">{errors.destination}</p>
          )}
        </div>
      </div>

      {/* Multi-Product Commodity Lines */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-[#062755] uppercase tracking-wider">
            Commodity Requirements
          </h4>
          {!compact && lines.length < 10 && (
            <button
              type="button"
              onClick={addLine}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#062755] hover:text-[#C38C31]"
            >
              <Plus className="w-4 h-4" /> Add Another Product
            </button>
          )}
        </div>

        {lines.map((line, idx) => (
          <div
            key={line.id}
            className="p-4 rounded-md bg-[#F4F6F9] border border-[#E2E8F0] space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#5E708C]">ITEM #{idx + 1}</span>
              {lines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLine(line.id)}
                  className="text-xs text-[#B91C1C] inline-flex items-center gap-1 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 [&>div]:min-w-0">
              <div>
                <label className="block text-xs font-medium text-[#062755] mb-1">Category</label>
                <select
                  value={line.category}
                  onChange={(e) => updateLine(line.id, 'category', e.target.value)}
                  className="w-full h-10 px-3 rounded border border-[#CBD5E1] bg-white text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#062755] mb-1">
                  Product <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  list={`products-list-${line.id}`}
                  value={line.productName}
                  onChange={(e) => updateLine(line.id, 'productName', e.target.value)}
                  placeholder="Select or type commodity..."
                  className="w-full h-10 px-3 rounded border border-[#CBD5E1] bg-white text-sm"
                />
                <datalist id={`products-list-${line.id}`}>
                  {PRODUCTS.map((p) => (
                    <option key={p.slug} value={p.name} />
                  ))}
                </datalist>
                {errors[`line_product_${idx}`] && (
                  <p className="text-xs text-[#B91C1C] mt-1">{errors[`line_product_${idx}`]}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#062755] mb-1">
                  Quantity &amp; Unit <span className="text-[#B91C1C]">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="1"
                    value={line.quantity}
                    onChange={(e) => updateLine(line.id, 'quantity', e.target.value)}
                    placeholder="e.g. 24"
                    className="w-1/2 h-10 px-3 rounded border border-[#CBD5E1] bg-white text-sm tabular-nums"
                  />
                  <select
                    value={line.unit}
                    onChange={(e) => updateLine(line.id, 'unit', e.target.value)}
                    className="w-1/2 h-10 px-2 rounded border border-[#CBD5E1] bg-white text-sm"
                  >
                    <option value="MT">MT</option>
                    <option value="20ft FCL">20ft FCL</option>
                    <option value="40ft FCL">40ft FCL</option>
                    <option value="Quintals">Quintals</option>
                    <option value="Bags">Bags</option>
                  </select>
                </div>
                {errors[`line_qty_${idx}`] && (
                  <p className="text-xs text-[#B91C1C] mt-1">{errors[`line_qty_${idx}`]}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#062755] mb-1">
                  Packaging Preference
                </label>
                <select
                  value={line.packaging}
                  onChange={(e) => updateLine(line.id, 'packaging', e.target.value)}
                  className="w-full h-10 px-3 rounded border border-[#CBD5E1] bg-white text-sm"
                >
                  <option>25 kg PP Woven Bag</option>
                  <option>50 kg PP Woven Bag</option>
                  <option>50 kg Jute Bag</option>
                  <option>25 kg Kraft Paper Bag</option>
                  <option>1000 kg Jumbo FIBC Bag</option>
                  <option>Custom / Private Label</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#062755] mb-1">
                  Grade / Spec Notes
                </label>
                <input
                  type="text"
                  value={line.grade}
                  onChange={(e) => updateLine(line.id, 'grade', e.target.value)}
                  placeholder="e.g., Sortex 99%, Feed Grade"
                  className="w-full h-10 px-3 rounded border border-[#CBD5E1] bg-white text-sm"
                />
              </div>

              {buyerMode === 'export' && (
                <div>
                  <label className="block text-xs font-medium text-[#062755] mb-1">Incoterms</label>
                  <select
                    value={line.incoterms}
                    onChange={(e) => updateLine(line.id, 'incoterms', e.target.value)}
                    className="w-full h-10 px-3 rounded border border-[#CBD5E1] bg-white text-sm"
                  >
                    <option value="FOB">FOB (Indian Port)</option>
                    <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                    <option value="CNF">CNF / CFR</option>
                    <option value="EXW">EXW (Vansda Facility)</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Notes */}
      {!compact && (
        <div>
          <label className="block text-sm font-medium text-[#062755] mb-1">
            Additional Specifications, Target Shipment Window, or Sample Request
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Specify target moisture/purity limits, third-party inspection needs (SGS/Intertek), or delivery schedule..."
            className="w-full p-3.5 rounded-md border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#062755]"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm tracking-wide transition-colors shadow-sm cursor-pointer"
      >
        <Send className="w-4 h-4" />
        Submit Request for Quote
      </button>
    </form>
  );
};
