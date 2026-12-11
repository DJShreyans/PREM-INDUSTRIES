import React, { createContext, useContext, useEffect, useState } from 'react';

export interface BasketItem {
  slug: string;
  name: string;
  category: string;
  defaultPackaging?: string;
}

interface InquiryBasketContextType {
  items: BasketItem[];
  addItem: (item: BasketItem) => void;
  removeItem: (slug: string) => void;
  clearBasket: () => void;
  hasItem: (slug: string) => boolean;
}

const InquiryBasketContext = createContext<InquiryBasketContextType | undefined>(undefined);

const STORAGE_KEY = 'prem_industries_rfq_basket_v1';

export const InquiryBasketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BasketItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const addItem = (item: BasketItem) => {
    setItems((prev) => (prev.some((i) => i.slug === item.slug) ? prev : [...prev, item]));
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const clearBasket = () => setItems([]);

  const hasItem = (slug: string) => items.some((i) => i.slug === slug);

  return (
    <InquiryBasketContext.Provider value={{ items, addItem, removeItem, clearBasket, hasItem }}>
      {children}
    </InquiryBasketContext.Provider>
  );
};

export function useInquiryBasket() {
  const ctx = useContext(InquiryBasketContext);
  if (!ctx) {
    throw new Error('useInquiryBasket must be used within InquiryBasketProvider');
  }
  return ctx;
}
