import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { InquiryBasketProvider } from './context/InquiryBasketContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuickContactBar } from './components/QuickContactBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { QualityPage } from './pages/QualityPage';
import { ExportServicesPage } from './pages/ExportServicesPage';
import { DomesticWholesalePage } from './pages/DomesticWholesalePage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <InquiryBasketProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FDFDFD] text-[#1A2433]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:categorySlug" element={<CategoryPage />} />
              <Route path="/products/:categorySlug/:productSlug" element={<ProductDetailPage />} />
              <Route path="/quality-sourcing" element={<QualityPage />} />
              <Route path="/export-services" element={<ExportServicesPage />} />
              <Route path="/domestic-wholesale" element={<DomesticWholesalePage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <QuickContactBar />
        </div>
      </BrowserRouter>
    </InquiryBasketProvider>
  );
}

export default App;
