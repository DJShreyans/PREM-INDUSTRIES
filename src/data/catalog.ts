export type CategorySlug =
  | 'food-grains'
  | 'pulses'
  | 'spices'
  | 'animal-feed-ingredients'
  | 'other-agro-products';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortDesc: string;
  longDesc: string;
  image: string;
}

export interface ProductSpecRow {
  parameter: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  botanicalOrType: string;
  category: CategorySlug;
  secondaryCategory?: CategorySlug;
  featured?: boolean;
  image: string;
  shortSummary: string;
  origin: string;
  hsCode: string;
  grades: string[];
  specs: ProductSpecRow[];
  packaging: string[];
  moqExport: string;
  moqDomestic: string;
  ports: string;
  incoterms: string;
  certifications: string;
  availability: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'food-grains',
    name: 'Food Grains',
    shortDesc: 'Export-grade & wholesale Bajra, Rice, and Maize sourced from prime Indian belts.',
    longDesc:
      'Cleaned, graded, and moisture-checked Indian cereal grains supplied for global importers, millers, and domestic wholesale grain markets.',
    image: '/images/rice.webp',
  },
  {
    slug: 'pulses',
    name: 'Pulses',
    shortDesc: 'Caliber-graded Chickpeas and Indian pulses meeting strict purity & moisture norms.',
    longDesc:
      'Machine-cleaned and sortex-ready Indian pulses procured directly from major producing belts for retail packers, food processors, and bulk traders.',
    image: '/images/chickpeas.webp',
  },
  {
    slug: 'spices',
    name: 'Spices',
    shortDesc: 'Aromatic Red Chillies, Turmeric, and Cumin Seeds selected for oil & color profile.',
    longDesc:
      'Authentic Indian whole and processed spices sourced from Gujarat, Rajasthan, and Southern spice hubs with export-compliant cleaning and packaging.',
    image: '/images/cumin.webp',
  },
  {
    slug: 'animal-feed-ingredients',
    name: 'Animal Feed Ingredients',
    shortDesc: 'Feed-grade Maize, Bajra, and oilseed meals formulated for commercial feed mills.',
    longDesc:
      'Consistent-specification energy and protein raw materials for poultry, cattle, and aqua feed manufacturers across domestic and export markets.',
    image: '/images/maize.webp',
  },
  {
    slug: 'other-agro-products',
    name: 'Other Agro Products',
    shortDesc: 'Oilseeds, agro by-products, and custom-sourced Indian agricultural commodities.',
    longDesc:
      'Custom procurement and bulk trading across sesame seeds, groundnuts, and allied Indian agro commodities tailored to buyer specifications.',
    image: '/images/hero-warehouse.webp',
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'bajra',
    name: 'Bajra (Pearl Millet)',
    botanicalOrType: 'Pennisetum glaucum • Food & Feed Grade',
    category: 'food-grains',
    secondaryCategory: 'animal-feed-ingredients',
    featured: true,
    image: '/images/bajra.webp',
    shortSummary:
      'Clean, bold-grain Indian Pearl Millet suitable for human consumption, flour milling, bird feed, and livestock nutrition.',
    origin: 'Gujarat / Rajasthan, India [PLACEHOLDER: confirm belt]',
    hsCode: '1008.21 [PLACEHOLDER: verify exact code]',
    grades: ['Machine Cleaned (Food Grade)', 'Sortex Cleaned', 'Feed / Bird-Seed Grade'],
    specs: [
      { parameter: 'Moisture', value: '[PLACEHOLDER: e.g., Max 12.0%]' },
      { parameter: 'Purity', value: '[PLACEHOLDER: e.g., 98.5% – 99.5% Min]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Max 0.5% – 1.0%]' },
      { parameter: 'Damaged / Discolored Grains', value: '[PLACEHOLDER: Max 2.0%]' },
      { parameter: 'Admixture', value: '[PLACEHOLDER: Max 1.0%]' },
      { parameter: 'Crop Year & Shelf Life', value: '[PLACEHOLDER: Current Crop • 12 Months]' },
    ],
    packaging: [
      '25 kg / 50 kg New PP Woven Bags [PLACEHOLDER]',
      '50 kg Jute Bags [PLACEHOLDER]',
      '1000 kg Jumbo FIBC Bags (On Request)',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~24 MT)]',
    moqDomestic: '[PLACEHOLDER: e.g., 10 MT / Full Truckload]',
    ports: '[PLACEHOLDER: Mundra / Hazira / Kandla / Nhava Sheva]',
    incoterms: 'FOB, CIF, CNF, EXW [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: FSSAI, APEDA, Phytosanitary, COA]',
    availability: 'Year-round supply',
  },
  {
    slug: 'rice',
    name: 'Indian Rice (Basmati & Non-Basmati)',
    botanicalOrType: 'Oryza sativa • Long-Grain, Parboiled & Raw',
    category: 'food-grains',
    featured: true,
    image: '/images/rice.webp',
    shortSummary:
      'Sortex-cleaned Basmati and Non-Basmati rice varieties (IR64, Sona Masoori, 1121, PR11) tailored to regional market demand.',
    origin: 'Gujarat / Punjab / Haryana / Andhra Pradesh, India [PLACEHOLDER]',
    hsCode: '1006.30 [PLACEHOLDER: verify variety HS]',
    grades: ['1121 Basmati (Steam / Sella / Raw)', 'IR64 Parboiled (5% / 25% Broken)', 'Sona Masoori / PR11 [PLACEHOLDER]'],
    specs: [
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 12.5% – 14.0%]' },
      { parameter: 'Average Grain Length', value: '[PLACEHOLDER: Variety-dependent mm]' },
      { parameter: 'Broken Grains', value: '[PLACEHOLDER: 2% / 5% / 25% Max by Grade]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Nil / Max 0.1%]' },
      { parameter: 'Damaged / Chalky Kernels', value: '[PLACEHOLDER: Max 1.0% – 3.0%]' },
      { parameter: 'Sorting', value: '100% Sortex Cleaned [PLACEHOLDER]' },
    ],
    packaging: [
      '10 kg / 25 kg / 50 kg PP Woven or Non-Woven Bags [PLACEHOLDER]',
      'Jute / BOPP Laminated Retail & Bulk Bags',
      'Private Label Buyer Branding [PLACEHOLDER]',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~24–25 MT)]',
    moqDomestic: '[PLACEHOLDER: e.g., 10 MT / Truckload]',
    ports: '[PLACEHOLDER: Mundra / Hazira / Nhava Sheva]',
    incoterms: 'FOB, CIF, CNF, EXW [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: APEDA, FSSAI, Phytosanitary, SGS Inspection]',
    availability: 'Year-round supply',
  },
  {
    slug: 'chickpeas',
    name: 'Chickpeas (Kabuli & Desi)',
    botanicalOrType: 'Cicer arietinum • Caliber-Graded Pulses',
    category: 'pulses',
    featured: true,
    image: '/images/chickpeas.webp',
    shortSummary:
      'Uniform, high-purity Kabuli and Desi chickpeas graded by sieve size for canning, hummus processing, splitting, and retail.',
    origin: 'Madhya Pradesh / Gujarat / Maharashtra, India [PLACEHOLDER]',
    hsCode: '0713.20 [PLACEHOLDER]',
    grades: ['Kabuli Chickpeas (42-44 / 44-46 / 58-60 Count) [PLACEHOLDER]', 'Desi Chickpeas (Whole & Chana Dal)'],
    specs: [
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 12.0%]' },
      { parameter: 'Purity', value: '[PLACEHOLDER: 99.0% Min]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Max 0.5%]' },
      { parameter: 'Damaged / Broken', value: '[PLACEHOLDER: Max 1.5% – 2.0%]' },
      { parameter: 'Count / Size (Kabuli)', value: '[PLACEHOLDER: Seeds per 100g / mm Sieve]' },
      { parameter: 'Processing', value: 'Machine Cleaned & Sortex Graded' },
    ],
    packaging: [
      '25 kg / 50 kg New PP Woven Bags [PLACEHOLDER]',
      '25 kg Multi-wall Kraft Paper Bags [PLACEHOLDER]',
      '1000 kg Jumbo Bags',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~24 MT)]',
    moqDomestic: '[PLACEHOLDER: e.g., 5–10 MT]',
    ports: '[PLACEHOLDER: Nhava Sheva / Mundra / Hazira]',
    incoterms: 'FOB, CIF, CNF, EXW [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: FSSAI, APEDA, Phytosanitary, COA]',
    availability: 'Year-round supply',
  },
  {
    slug: 'maize',
    name: 'Yellow Maize (Food & Animal Feed Grade)',
    botanicalOrType: 'Zea mays • Cereal Grain & Energy Feed',
    category: 'animal-feed-ingredients',
    secondaryCategory: 'food-grains',
    featured: true,
    image: '/images/maize.webp',
    shortSummary:
      'Clean, sun-dried Indian Yellow Maize supplied in both human-food milling grade and high-energy animal feed grade.',
    origin: 'Gujarat / Maharashtra / Karnataka / Bihar, India [PLACEHOLDER]',
    hsCode: '1005.90 [PLACEHOLDER]',
    grades: ['Animal Feed Grade', 'Human Consumption / Starch Milling Grade'],
    specs: [
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 13.0% – 14.0%]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Max 1.0% – 2.0%]' },
      { parameter: 'Broken / Shrivelled', value: '[PLACEHOLDER: Max 2.0% – 3.0%]' },
      { parameter: 'Aflatoxin (Feed/Food)', value: '[PLACEHOLDER: Max ppb per Buyer Norm]' },
      { parameter: 'Admixture', value: '[PLACEHOLDER: Max 1.0%]' },
      { parameter: 'Color', value: 'Bright Natural Yellow' },
    ],
    packaging: [
      '50 kg PP Woven Bags [PLACEHOLDER]',
      '1000 kg FIBC Jumbo Bags',
      'Bulk in Container (Container Liner) [PLACEHOLDER]',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~22–24 MT)]',
    moqDomestic: '[PLACEHOLDER: e.g., Full Truckload]',
    ports: '[PLACEHOLDER: Mundra / Kandla / Hazira / Nhava Sheva]',
    incoterms: 'FOB, CIF, CNF, EXW [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: Phytosanitary, Aflatoxin COA, Fumigation]',
    availability: 'Year-round supply',
  },
  {
    slug: 'red-chillies',
    name: 'Red Chillies (Whole & Ground)',
    botanicalOrType: 'Capsicum annuum • Teja, Sannam, Byadgi & Kashmiri',
    category: 'spices',
    featured: true,
    image: '/images/red-chillies.webp',
    shortSummary:
      'Sun-dried whole Indian Red Chillies (with or without stem) and chilli powder selected for heat (SHU) and natural ASTA color.',
    origin: 'Gujarat / Andhra Pradesh / Telangana / Karnataka, India [PLACEHOLDER]',
    hsCode: '0904.21 [PLACEHOLDER]',
    grades: ['S17 Teja (High Pungency)', 'S4 Sannam', 'Byadgi / Kashmiri (High Color)', 'Stemless / Crushed / Powder [PLACEHOLDER]'],
    specs: [
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 11.0% – 12.0%]' },
      { parameter: 'Pungency (SHU)', value: '[PLACEHOLDER: Variety-specific SHU]' },
      { parameter: 'Color Value (ASTA)', value: '[PLACEHOLDER: Variety-specific ASTA]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Max 0.5% – 1.0%]' },
      { parameter: 'Broken / Loose Seeds', value: '[PLACEHOLDER: Max 2.0%]' },
      { parameter: 'Sudan Dye / Aflatoxin', value: 'Tested / Free per Import Standards [PLACEHOLDER]' },
    ],
    packaging: [
      '5 kg / 10 kg / 25 kg Jute Bags or Cartons [PLACEHOLDER]',
      'Compressed Bales / PP Bags with Inner Liner',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~6–7 MT Whole / 15 MT Powder)]',
    moqDomestic: '[PLACEHOLDER: e.g., 2–5 MT]',
    ports: '[PLACEHOLDER: Mundra / Nhava Sheva / Chennai]',
    incoterms: 'FOB, CIF, CNF [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: Spices Board, FSSAI, Phytosanitary, COA]',
    availability: 'Year-round supply',
  },
  {
    slug: 'turmeric',
    name: 'Turmeric (Fingers & Powder)',
    botanicalOrType: 'Curcuma longa • Erode, Salem, Rajapuri & Sangli',
    category: 'spices',
    featured: true,
    image: '/images/turmeric.webp',
    shortSummary:
      'Single/double-polished whole Turmeric fingers and vibrant golden Turmeric powder graded for natural curcumin content.',
    origin: 'Maharashtra / Tamil Nadu / Telangana, India [PLACEHOLDER]',
    hsCode: '0910.30 [PLACEHOLDER]',
    grades: ['Salem / Erode / Rajapuri Fingers (Polished)', 'Turmeric Powder (2% – 5% Curcumin) [PLACEHOLDER]'],
    specs: [
      { parameter: 'Curcumin Content', value: '[PLACEHOLDER: 2.0% – 5.0% by Variety]' },
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 10.0% – 12.0%]' },
      { parameter: 'Total Ash / Acid Insoluble Ash', value: '[PLACEHOLDER: Within ASTA/ISO Limits]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Max 0.5%]' },
      { parameter: 'Lead Chromate', value: 'Nil / Certified Free [PLACEHOLDER]' },
      { parameter: 'Finish', value: 'Single or Double Polished [PLACEHOLDER]' },
    ],
    packaging: [
      '25 kg / 50 kg PP Woven or Jute Bags [PLACEHOLDER]',
      '25 kg Paper Bags with Moisture Barrier Liner',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~18–20 MT)]',
    moqDomestic: '[PLACEHOLDER: e.g., 5 MT]',
    ports: '[PLACEHOLDER: Nhava Sheva / Mundra / Tuticorin]',
    incoterms: 'FOB, CIF, CNF [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: Spices Board, FSSAI, Phytosanitary, Lab COA]',
    availability: 'Year-round supply',
  },
  {
    slug: 'cumin-seeds',
    name: 'Cumin Seeds (Jeera)',
    botanicalOrType: 'Cuminum cyminum • 98% / 99% / 99.5% Purity',
    category: 'spices',
    featured: true,
    image: '/images/cumin.webp',
    shortSummary:
      'High-aroma Gujarat and Rajasthan Cumin Seeds available in Singapore, Europe, and Gulf quality machine/sortex grades.',
    origin: 'Unjha / Gujarat & Rajasthan, India [PLACEHOLDER]',
    hsCode: '0909.31 [PLACEHOLDER]',
    grades: ['99.5% Sortex (Europe Quality)', '99.0% Machine Cleaned (Singapore Quality)', '98.0% FAQ [PLACEHOLDER]'],
    specs: [
      { parameter: 'Purity', value: '[PLACEHOLDER: 98.0% / 99.0% / 99.5%]' },
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 8.0% – 9.0%]' },
      { parameter: 'Volatile Oil', value: '[PLACEHOLDER: Min 2.5% – 3.5%]' },
      { parameter: 'Foreign Matter', value: '[PLACEHOLDER: Max 0.5% – 1.0%]' },
      { parameter: 'Admixture', value: '[PLACEHOLDER: Max 0.5%]' },
      { parameter: 'Pesticide / ETO Compliance', value: '[PLACEHOLDER: As per destination regulation]' },
    ],
    packaging: [
      '25 kg / 50 kg New PP or Jute Bags [PLACEHOLDER]',
      '25 kg Multi-wall Kraft Paper Bags',
    ],
    moqExport: '[PLACEHOLDER: e.g., 1 × 20ft FCL (~13–14 MT)]',
    moqDomestic: '[PLACEHOLDER: e.g., 1–5 MT]',
    ports: '[PLACEHOLDER: Mundra / Hazira / Nhava Sheva]',
    incoterms: 'FOB, CIF, CNF [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: Spices Board, FSSAI, Phytosanitary, COA]',
    availability: 'Year-round supply',
  },
  {
    slug: 'soybean-meal',
    name: 'Soybean Meal (SBM) & Oilseed Meals',
    botanicalOrType: 'High-Protein Feed Raw Material • Poultry & Cattle',
    category: 'animal-feed-ingredients',
    featured: false,
    image: '/images/maize.webp',
    shortSummary:
      'Non-GMO Indian Soybean Meal, Rapeseed Meal, and De-Oiled Rice Bran (DORB) sourced for commercial feed mills.',
    origin: 'Madhya Pradesh / Gujarat / Maharashtra, India [PLACEHOLDER]',
    hsCode: '2304.00 [PLACEHOLDER]',
    grades: ['High-Protein Soybean Meal (46%–48% Protein)', 'Rapeseed Extraction Meal', 'DORB [PLACEHOLDER]'],
    specs: [
      { parameter: 'Crude Protein', value: '[PLACEHOLDER: 46% – 48% Min (SBM)]' },
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 11.0% – 12.0%]' },
      { parameter: 'Crude Fiber', value: '[PLACEHOLDER: Max 6.0% – 7.0%]' },
      { parameter: 'Sand & Silica', value: '[PLACEHOLDER: Max 1.5% – 2.0%]' },
      { parameter: 'Urease Activity', value: '[PLACEHOLDER: 0.05 – 0.30 pH rise]' },
    ],
    packaging: ['50 kg PP Woven Bags [PLACEHOLDER]', '1000 kg Jumbo FIBC Bags', 'Container Bulk Liner'],
    moqExport: '[PLACEHOLDER: 1 × 20ft FCL (~20–22 MT)]',
    moqDomestic: '[PLACEHOLDER: Full Truckload]',
    ports: '[PLACEHOLDER: Mundra / Kandla / Nhava Sheva]',
    incoterms: 'FOB, CIF, CNF [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: Non-GMO, Phytosanitary, COA]',
    availability: 'Year-round supply',
  },
  {
    slug: 'sesame-groundnuts',
    name: 'Sesame Seeds & Groundnuts (Other Agro)',
    botanicalOrType: 'Sesamum indicum & Arachis hypogaea • Oilseeds',
    category: 'other-agro-products',
    featured: false,
    image: '/images/hero-warehouse.webp',
    shortSummary:
      'Natural & hulled Sesame Seeds and Bold/Java Groundnuts procured from Gujarat oilseed belts for food and oil extraction.',
    origin: 'Gujarat, India [PLACEHOLDER]',
    hsCode: '1207.40 / 1202.42 [PLACEHOLDER]',
    grades: ['Natural White Sesame (99.95% Sortex)', 'Hulled Sesame', 'Bold / Java Peanuts [PLACEHOLDER]'],
    specs: [
      { parameter: 'Purity', value: '[PLACEHOLDER: 99.9% – 99.95% (Sesame)]' },
      { parameter: 'Oil Content', value: '[PLACEHOLDER: 48% – 50% Min]' },
      { parameter: 'Moisture', value: '[PLACEHOLDER: Max 5.0% – 7.0%]' },
      { parameter: 'FFA (Free Fatty Acid)', value: '[PLACEHOLDER: Max 1.5% – 2.0%]' },
      { parameter: 'Aflatoxin', value: '[PLACEHOLDER: Within EU/Global Limits]' },
    ],
    packaging: ['25 kg / 50 kg PP Woven or Paper Bags', '25 kg Vacuum Packs (Peanuts) [PLACEHOLDER]'],
    moqExport: '[PLACEHOLDER: 1 × 20ft FCL (~18–19 MT)]',
    moqDomestic: '[PLACEHOLDER: 5–10 MT]',
    ports: '[PLACEHOLDER: Mundra / Pipavav / Hazira]',
    incoterms: 'FOB, CIF, CNF [PLACEHOLDER]',
    certifications: '[PLACEHOLDER: APEDA / IOPEPC, FSSAI, Phytosanitary, COA]',
    availability: 'Year-round supply',
  },
];

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === slug || p.secondaryCategory === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
