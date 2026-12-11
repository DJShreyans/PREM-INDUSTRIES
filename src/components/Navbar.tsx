import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { useInquiryBasket } from '../context/InquiryBasketContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { items } = useInquiryBasket();
  const location = useLocation();
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.botanicalOrType.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.grades.some((g) => g.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-[#062755] text-[#FDFDFD] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="truncate flex items-center gap-2 text-[#E1CCA4]">
            <span className="font-medium text-white">Vansda, Gujarat, India</span>
            <span className="hidden lg:inline text-[#95A0B1]">•</span>
            <span className="hidden lg:inline text-[#E2E8F0]">
              Manufacturing, Trading, Export-Import &amp; Grain Wholesale
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phones[0].raw}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-[#CDA45D] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C38C31]" />
              {COMPANY_INFO.phones[0].display}
            </a>
            <a
              href={`tel:${COMPANY_INFO.phones[1].raw}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-[#CDA45D] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C38C31]" />
              {COMPANY_INFO.phones[1].display}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#CDA45D] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#C38C31]" />
              <span className="hidden sm:inline">{COMPANY_INFO.email}</span>
              <span className="sm:hidden">Email Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="bg-[#FDFDFD] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label="Prem Industries Home"
          >
            <img
              src="/images/prem-logo.png"
              alt="Prem Industries — Beyond Borders"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#1A2433] whitespace-nowrap">
            <Link
              to="/about"
              className={`py-2 hover:text-[#C38C31] transition-colors ${
                isActive('/about') ? 'text-[#062755] font-semibold border-b-2 border-[#C38C31]' : ''
              }`}
            >
              About Us
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <Link
                to="/products"
                className={`py-2 inline-flex items-center gap-1 hover:text-[#C38C31] transition-colors ${
                  isActive('/products') ? 'text-[#062755] font-semibold border-b-2 border-[#C38C31]' : ''
                }`}
              >
                Products <ChevronDown className="w-4 h-4" />
              </Link>
              {productsMenuOpen && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl p-3 space-y-1">
                    <Link
                      to="/products"
                      onClick={() => setProductsMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-xs font-semibold uppercase tracking-wider text-[#062755] bg-[#F4F6F9] hover:bg-[#E1CCA4]/40"
                    >
                      All Commodities &amp; Search →
                    </Link>
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/products/${cat.slug}`}
                        onClick={() => setProductsMenuOpen(false)}
                        className="block px-3 py-2 rounded-md hover:bg-[#F4F6F9] transition-colors"
                      >
                        <div className="text-sm font-semibold text-[#062755]">{cat.name}</div>
                        <div className="text-xs text-[#64748B] line-clamp-1">{cat.shortDesc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/quality-sourcing"
              className={`py-2 hover:text-[#C38C31] transition-colors ${
                isActive('/quality-sourcing') ? 'text-[#062755] font-semibold border-b-2 border-[#C38C31]' : ''
              }`}
            >
              Quality &amp; Sourcing
            </Link>
            <Link
              to="/export-services"
              className={`py-2 hover:text-[#C38C31] transition-colors ${
                isActive('/export-services') ? 'text-[#062755] font-semibold border-b-2 border-[#C38C31]' : ''
              }`}
            >
              Export Services
            </Link>
            <Link
              to="/domestic-wholesale"
              className={`py-2 hover:text-[#C38C31] transition-colors ${
                isActive('/domestic-wholesale') ? 'text-[#062755] font-semibold border-b-2 border-[#C38C31]' : ''
              }`}
            >
              Domestic Wholesale
            </Link>
            <Link
              to="/gallery"
              className={`py-2 hover:text-[#C38C31] transition-colors ${
                isActive('/gallery') ? 'text-[#062755] font-semibold border-b-2 border-[#C38C31]' : ''
              }`}
            >
              Gallery
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-md border border-[#E2E8F0] text-[#062755] hover:bg-[#F4F6F9] transition-colors"
              aria-label="Search products"
              title="Search commodities"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              to="/contact"
              className="relative p-2.5 rounded-md border border-[#E2E8F0] text-[#062755] hover:bg-[#F4F6F9] transition-colors"
              title="Inquiry Basket"
              aria-label={`Inquiry Basket (${items.length} items)`}
            >
              <ShoppingBag className="w-4 h-4" />
              {items.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#C38C31] text-[#062755] text-[11px] font-bold flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#C38C31] hover:bg-[#CDA45D] text-[#062755] font-bold text-sm tracking-wide transition-colors shadow-sm"
            >
              Request a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-md border border-[#E2E8F0] text-[#062755]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 py-4 space-y-1.5 max-h-[calc(100vh-116px)] overflow-y-auto shadow-lg">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/products', label: 'All Products' },
              ...CATEGORIES.map((c) => ({ to: `/products/${c.slug}`, label: `— ${c.name}` })),
              { to: '/quality-sourcing', label: 'Quality & Sourcing' },
              { to: '/export-services', label: 'Export Services' },
              { to: '/domestic-wholesale', label: 'Domestic Wholesale' },
              { to: '/gallery', label: 'Facility & Operations Gallery' },
              { to: '/contact', label: 'Request a Quote / Contact' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-[#062755] hover:bg-[#F4F6F9]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Product Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#062755]/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="bg-white w-full max-w-2xl rounded-lg shadow-2xl border border-[#E2E8F0] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E2E8F0]">
              <Search className="w-5 h-5 text-[#5E708C]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Bajra, Rice, Chickpeas, Maize, Red Chillies, Turmeric, Cumin..."
                className="w-full text-sm text-[#1A2433] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#64748B] hover:text-[#062755]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto divide-y divide-[#F4F6F9]">
              {searchResults.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#64748B]">
                  No matching commodity found.{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate('/contact');
                    }}
                    className="text-[#062755] font-semibold underline"
                  >
                    Submit a custom sourcing inquiry
                  </button>
                </div>
              ) : (
                searchResults.map((product) => (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/products/${product.category}/${product.slug}`);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-[#F4F6F9] flex items-center gap-4 transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded object-cover border border-[#E2E8F0] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#062755] truncate">
                        {product.name}
                      </div>
                      <div className="text-xs text-[#64748B] truncate">{product.botanicalOrType}</div>
                    </div>
                    <span className="text-xs font-semibold text-[#C38C31] shrink-0">
                      View Specs →
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
