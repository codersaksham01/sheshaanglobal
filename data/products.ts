export type CategorySlug =
  "fresh-vegetables" | "fresh-fruits" | "spices-herbs" | "grains-pulses" | "dry-fruits-nuts";

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  seoTitle: string;
  metaDescription: string;
  h1Headline: string;
  description: string;
  primaryHsChapter: string;
}

export interface EmpiricalSpecifications {
  primaryGrade: string;
  moistureTolerance: string;
  purityAdmixture: string;
  cropYear: string;
  colorAppearance: string;
  brokenOrDefectLimit: string;
  microbiologicalLimits: string;
}

export interface LogisticsParameters {
  standardPackaging: string;
  container20ft: string;
  container40ft: string;
  transitClimateControl: string;
  gatewayPorts: string[];
  incoterms: string[];
  eligibleQuantityValue: string;
  eligibleQuantityUnitText: string;
}

export interface HarvestSeasonality {
  sowingWindow: string;
  harvestWindow: string;
  peakExportMonths: string[];
  leanMonths: string[];
  priceVolatilityNote: string;
}

export interface ExportCommodity {
  sku: string;
  slug: string;
  legacySlug?: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  hsCode: string;
  primaryKeyword: string;
  monthlySearchVolume: number;
  seoTitle: string;
  metaDescription: string;
  h1Headline: string;
  originCluster: string;
  varieties: string[];
  certifications: string[];
  image: string;
  specs: EmpiricalSpecifications;
  logistics: LogisticsParameters;
  harvestCalendar: HarvestSeasonality;
  executiveSummary: string;
  geoExtractBlock: string;
}

export const CATEGORIES: ProductCategory[] = [
  {
    slug: "fresh-vegetables",
    name: "Fresh Vegetables",
    seoTitle: "Fresh Vegetable Exports from India | Sheshaan Global",
    metaDescription:
      "Fresh vegetables exporter from India: Nashik red onions 45-65mm, G4 green chillies, Kufri potatoes, Roma tomatoes and 07032000 garlic — 40ft reefer FCL via JNPT and Mundra. GST & IEC registered.",
    h1Headline: "Fresh Vegetables Exporter in India: Bulk Cold-Chain Produce",
    description:
      "Farm-cluster sourcing from Maharashtra, Gujarat and Karnataka; pre-cooling, NPPO phytosanitary certification, NPPO/DPD clearance at JNPT and Mundra, and 40ft High Cube reefer logistics. MOQ 1 x FCL.",
    primaryHsChapter: "Chapter 07 (Edible Vegetables, Roots & Tubers)",
  },
  {
    slug: "fresh-fruits",
    name: "Fresh Fruits",
    seoTitle: "Fresh Fruit Exports from India | Sheshaan Global",
    metaDescription:
      "Fresh fruits exporter from India: Pollachi semi-husked coconuts (550g-650g, CDB-registered), G9 Cavendish bananas, Nashik table grapes, Bhagwa pomegranates and GI Alphonso mangoes. 40ft CA reefer FCL.",
    h1Headline: "Fresh Fruits Exporter in India: CDB-Registered Coconut Lines & GI Mangoes",
    description:
      "Mature coconuts and table fruits harvested at 80%+ physiological maturity, packed in ventilated cartons and 25-nut mesh bags, moved on controlled-atmosphere reefers or air freight from JNPT, Mundra and Chennai.",
    primaryHsChapter: "Chapter 08 (Edible Fruit & Nuts)",
  },
  {
    slug: "spices-herbs",
    name: "Spices & Herbs",
    seoTitle: "Spice Exports from India | Sheshaan Global",
    metaDescription:
      "Indian spices exporter: Unjha cumin 99-99.5% sortex clean, Sangli/Salem turmeric 3-5% curcumin, Guntur S4/Teja dried red chillies, coriander and Malabar black pepper. 25kg/50kg sacks, FOB JNPT or Mundra.",
    h1Headline: "Leading Spices Exporter in India: Whole, Ground & Blended Spices",
    description:
      "Whole and ground spices machine-cleaned and sortex-graded, steam-sterilized (ETO-free), sourced from Unjha, Sangli, Guntur and Idukki hubs; ASTA-grade and EU-MRL residue testing per contract.",
    primaryHsChapter: "Chapter 09 (Coffee, Tea, Mate & Spices)",
  },
  {
    slug: "grains-pulses",
    name: "Grains & Pulses",
    seoTitle: "Grain, Rice & Pulse Exports from India | Sheshaan Global",
    metaDescription:
      "Indian grains & pulses exporter: 1121/1509 basmati (8.35mm AGL), Sharbati milling wheat, yellow maize, Kabuli chickpeas 42-44 count, split toor and moong dals, Bold/Java groundnuts. 24-26 MT per 20ft FCL via Mundra.",
    h1Headline: "Grains, Basmati Rice & Pulses Exporter in India: Bulk Shipments",
    description:
      "Sortex-cleaned cereals, 12-24 month aged basmati, milling wheat, oilseeds and pulses shipped in 20ft/40ft FCL; SGS pre-shipment inspection, L/C at sight or 30/70 TT. FOB, CFR and CIF available.",
    primaryHsChapter: "Chapters 07, 10, 12 & 17 (Cereals, Pulses, Oilseeds & Sugars)",
  },
  {
    slug: "dry-fruits-nuts",
    name: "Dry Fruits & Nuts",
    seoTitle: "Dry Fruit & Nut Exports from India | Sheshaan Global",
    metaDescription:
      "Indian dry fruits & nuts exporter: W180-W320 whole white cashew kernels (aflatoxin-tested, max 4 ppb) and GI Mithila 5+ Suta Phool makhana 15mm-18mm, in nitrogen-flushed vacuum packs. 20ft/40ft FCL.",
    h1Headline: "Dry Fruits & Nuts Exporter in India: Cashew Kernels & Fox Nuts",
    description:
      "AFI-grade white cashew kernels and GI-registered Bihar Phool makhana (fox nuts); ISO 22000 / HACCP documented processing, nitrogen-flushed, moisture-barrier export packaging, 12-18 month shelf life in sealed packs.",
    primaryHsChapter: "Chapter 08 (Edible Nuts & Fox Nuts)",
  },
];

interface RawCommoditySeed {
  sku: string;
  slug: string;
  legacySlug?: string;
  name: string;
  categorySlug: CategorySlug;
  hsCode: string;
  primaryKeyword: string;
  monthlySearchVolume: number;
  seoTitle: string;
  metaDescription: string;
  h1Headline: string;
  originCluster: string;
  varieties: string[];
  certifications?: string[];
  image: string;
  primaryGrade: string;
  moistureTolerance: string;
  purityAdmixture: string;
  colorAppearance: string;
  brokenOrDefectLimit: string;
  microbiologicalLimits?: string;
  standardPackaging: string;
  container20ft: string;
  container40ft: string;
  transitClimateControl: string;
  gatewayPorts: string[];
  eligibleQuantityValue: string;
  eligibleQuantityUnitText: string;
  sowingWindow: string;
  harvestWindow: string;
  peakExportMonths: string[];
  leanMonths: string[];
  priceVolatilityNote: string;
}

export const RAW_COMMODITIES: RawCommoditySeed[] = [
  // ============================================================================
  // CATEGORY 1: FRESH VEGETABLES (12 Commodities)
  // ============================================================================
  {
    sku: "SG-VEG-ONI-001",
    slug: "fresh-onion-exporter-india",
    legacySlug: "fresh-onions",
    name: "Fresh Red Onion",
    categorySlug: "fresh-vegetables",
    hsCode: "07031010",
    primaryKeyword: "onion exporter in india",
    monthlySearchVolume: 6600,
    seoTitle: "Fresh Onion Exporter in India | Nashik Red Onions | Sheshaan Global",
    metaDescription:
      "Indian fresh red onion exporter: Nashik 45-65mm export-grade onions in 25kg leno mesh bags, 29 MT per 40ft HC reefer, +1 to +3 C transit via JNPT. FOB, CFR or CIF; GST & IEC registered.",
    h1Headline: "Fresh Onion Exporter in India: Red, Pink & White Nashik Onions",
    originCluster: "Nashik (Lasalgaon & Pimpalgaon), Maharashtra",
    varieties: ["Nashik Dark Red (Garwa)", "NHRDF Red", "Agrifound Light Red", "Pol Onion"],
    certifications: [
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "Phytosanitary Certificate",
      "Fumigation Certificate",
      "SGS Inspection",
    ],
    image: "/assets/products/fresh-red-onion-nashik.jpg",
    primaryGrade: "45mm–55mm (Medium) / 55mm–65mm+ (Jumbo) Diameter",
    moistureTolerance: "Max 13.5% (Well-cured double outer skin)",
    purityAdmixture: "< 0.5% soil/foreign matter; 0% sprouting or neck rot",
    colorAppearance: "Deep purplish-red globe, tight dry papery skin",
    brokenOrDefectLimit: "< 1.5% mechanical peel defect",
    standardPackaging: "5kg, 10kg, 25kg, 50kg Red Ventilated Leno Mesh Bags / Jute Bags",
    container20ft: "14.5 MT per 20ft Reefer FCL",
    container40ft: "29 MT per 40ft HC Reefer FCL (1,160 bags x 25kg)",
    transitClimateControl: "+1°C to +3°C, 65–70% RH, 15 CBM/h fresh air exchange",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "29",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft Reefer FCL)",
    sowingWindow: "Oct–Nov (Rabi / Garwa) & Jun–Jul (Kharif)",
    harvestWindow: "Mar–May (Rabi Main Crop) & Nov–Feb (Late Kharif)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Dec"],
    leanMonths: ["Aug", "Sep", "Oct"],
    priceVolatilityNote:
      "Rabi harvest (March–June) offers lowest moisture and longest storage life; monsoon months experience tighter supply.",
  },
  {
    sku: "SG-VEG-ONI-002",
    slug: "white-onion-exporter-india",
    name: "Fresh White Onion",
    categorySlug: "fresh-vegetables",
    hsCode: "07031010",
    primaryKeyword: "white onion exporter in india",
    monthlySearchVolume: 1800,
    seoTitle: "White Onion Exporter in India | 50mm+ Nashik & Gujarat",
    metaDescription:
      "Bulk fresh white onion exporter in India. High-TSS 50mm+ white onions from Maharashtra & Gujarat for retail & dehydration. 29 MT per 40ft reefer container.",
    h1Headline: "Fresh White Onion Exporter in India: High-Solids Bulk Supply",
    originCluster: "Alibag & Nashik, Maharashtra / Mahuva, Gujarat",
    varieties: ["Agrifound White", "Phule Safed", "Mahuva High-TSS White", "Alibag Sweet White"],
    image: "/assets/products/fresh-white-onion.jpg",
    primaryGrade: "45mm–55mm / 55mm–70mm Calibrated Diameter",
    moistureTolerance: "Max 13.0% (High Total Soluble Solids 12–14° Brix)",
    purityAdmixture: "< 0.5% foreign matter; free from black mold",
    colorAppearance: "Snow-white uniform globe with double cured papery tunic",
    brokenOrDefectLimit: "< 1.0% skin split or bruising",
    standardPackaging: "10kg, 20kg, 25kg White Leno Mesh Bags or 10kg Ventilated Cartons",
    container20ft: "14 MT per 20ft Reefer FCL",
    container40ft: "28–29 MT per 40ft HC Reefer FCL",
    transitClimateControl: "+1°C to +2°C, 65–70% RH, 15 CBM/h ventilation",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "28",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft Reefer FCL)",
    sowingWindow: "Oct–Dec (Rabi Season)",
    harvestWindow: "Feb–May",
    peakExportMonths: ["Feb", "Mar", "Apr", "May", "Jun"],
    leanMonths: ["Jul", "Aug", "Sep"],
    priceVolatilityNote:
      "Forward contracts recommended in Q1 during peak Maharashtra and Gujarat curing season.",
  },
  {
    sku: "SG-VEG-ONI-003",
    slug: "pink-rose-onion-exporter-india",
    name: "Fresh Pink & Bangalore Rose Onion",
    categorySlug: "fresh-vegetables",
    hsCode: "07031010",
    primaryKeyword: "rose onion exporter in india",
    monthlySearchVolume: 1400,
    seoTitle: "Pink & Bangalore Rose Onion Exporter in India | Bulk FCL",
    metaDescription:
      "Export-grade Pink Onion and GI-tagged Bangalore Rose Onion exporter in India. Calibrated 28mm–40mm & 45mm–60mm sizes for Southeast Asia & GCC importers.",
    h1Headline: "Pink & Bangalore Rose Onion Exporter in India: GCC & APAC Grade",
    originCluster: "Chikkaballapur, Karnataka & Nashik, Maharashtra",
    varieties: [
      "Bangalore Rose Onion (28mm–40mm)",
      "Maharashtra Pink Onion (45mm–60mm)",
      "Krishnapuram Rose",
    ],
    image: "/assets/products/fresh-red-onion-nashik.jpg",
    primaryGrade: "28mm–35mm (Rose Small) / 45mm–60mm (Pink Medium-Large)",
    moistureTolerance: "Max 13.0%",
    purityAdmixture: "< 0.4% root/soil residue",
    colorAppearance: "Bright rose-pink to scarlet outer skin, high anthocyanin & pungency",
    brokenOrDefectLimit: "< 1.0% twin bulbs or loose skin",
    standardPackaging: "5kg, 10kg, 25kg Rose Mesh Bags / Bamboo Baskets / Corrugated Boxes",
    container20ft: "14 MT per 20ft Reefer FCL",
    container40ft: "28–29 MT per 40ft HC Reefer FCL",
    transitClimateControl: "+2°C to +4°C, 65–70% RH, 15 CBM/h air exchange",
    gatewayPorts: ["Chennai Port, Tamil Nadu", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "28",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft Reefer FCL)",
    sowingWindow: "May–Jun & Sep–Oct",
    harvestWindow: "Aug–Nov & Jan–Apr",
    peakExportMonths: ["Jan", "Feb", "Mar", "Aug", "Sep", "Oct", "Nov"],
    leanMonths: ["May", "Jun"],
    priceVolatilityNote:
      "High demand from Malaysia (Port Klang), Singapore, and Sri Lanka drives peak Q3–Q4 bookings.",
  },
  {
    sku: "SG-VEG-CHL-004",
    slug: "green-chilli-exporter-india",
    legacySlug: "green-chillies",
    name: "Fresh Green Chilli (G4 & Teja)",
    categorySlug: "fresh-vegetables",
    hsCode: "07096010",
    primaryKeyword: "green chilli exporter in india",
    monthlySearchVolume: 2400,
    seoTitle: "Green Chilli Exporter in India | G4 Pungent Chillies",
    metaDescription:
      "Indian green chilli exporter: G4 & Teja varieties, 7-10cm pods, pre-cooled residue-tested 3.8kg/5kg cartons, 14-15 MT per 40ft reefer via JNPT, air cargo from BOM/DEL.",
    h1Headline: "Fresh Green Chilli Exporter in India (G4 & Teja Lines)",
    originCluster: "Nashik & Pune, Maharashtra / Guntur, Andhra Pradesh",
    varieties: [
      "G4 High-Pungency Green Chilli",
      "Teja S17 Fresh Green",
      "Bullet Green Chilli",
      "Picador / Jalapeno",
    ],
    image: "/assets/products/green-chilli-g4.jpg",
    primaryGrade: "7cm–10cm Length, Intact Green Calyx & Stalk",
    moistureTolerance: "82%–85% natural turgidity (Pre-cooled at +7°C)",
    purityAdmixture: "100% hand-sorted; 0% yellow/red discoloration or pest damage",
    colorAppearance: "Glossy dark emerald green, straight firm pod",
    brokenOrDefectLimit: "< 1.0% broken tips or detached stems",
    microbiologicalLimits: "EU-MRL & GCC MOCCAE pesticide residue compliant; 0% Salmonella/E. coli",
    standardPackaging: "3.8kg net (4.2kg gross) / 5kg Ventilated 5-Ply Corrugated Cartons",
    container20ft: "7.5 MT per 20ft Reefer FCL",
    container40ft: "14–15 MT per 40ft HC Reefer FCL (3,500–3,800 cartons)",
    transitClimateControl: "+7°C to +8°C, 85–90% RH, Ethylene absorber sachets installed",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mumbai (BOM) & Delhi (DEL) Air Cargo"],
    eligibleQuantityValue: "14",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Year-round staggered irrigated sowing",
    harvestWindow: "Year-round continuous picking",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "Oct", "Nov", "Dec"],
    leanMonths: ["Jul", "Aug"],
    priceVolatilityNote:
      "Winter and spring harvests yield maximum skin gloss and longest 21-day cold-chain shelf life.",
  },
  {
    sku: "SG-VEG-TOM-005",
    slug: "fresh-tomato-exporter-india",
    legacySlug: "tomatoes",
    name: "Fresh Tomato",
    categorySlug: "fresh-vegetables",
    hsCode: "07020000",
    primaryKeyword: "tomato exporter in india",
    monthlySearchVolume: 1600,
    seoTitle: "Fresh Tomato Exporter in India | Hybrid Round & Roma",
    metaDescription:
      "Bulk fresh tomato exporter in India from Narayangaon & Nashik, Maharashtra. Firm semi-ripe Class I tomatoes in 7kg cartons shipped via reefer to UAE & Oman.",
    h1Headline: "Fresh Tomato Exporter in India: Long-Shelf-Life Hybrid & Roma",
    originCluster: "Narayangaon (Pune) & Nashik, Maharashtra / Kolar, Karnataka",
    varieties: [
      "Abhinav Hybrid Round",
      "Roma / Plum Oval",
      "US-440 Long Shelf-Life",
      "Cherry Tomato",
    ],
    image: "/assets/products/fresh-tomato.jpg",
    primaryGrade: "55mm–75mm Calibrated Diameter (60g–110g per fruit), Breaker/Turning Stage",
    moistureTolerance: "90%–93% natural fruit moisture, firm pericarp wall (>6mm)",
    purityAdmixture: "0% soil, calyx-free or calyx-on per buyer spec, residue tested",
    colorAppearance: "Uniform breaker-pink to bright red, blemish-free smooth skin",
    brokenOrDefectLimit: "< 1.0% growth cracks or compression bruising",
    standardPackaging: "5kg, 7kg, 10kg 5-Ply Ventilated Telescopic Cartons / Plastic Crates",
    container20ft: "10 MT per 20ft Reefer FCL",
    container40ft: "20–22 MT per 40ft HC Reefer FCL (Palletized)",
    transitClimateControl: "+10°C to +12°C, 85–90% RH, 20 CBM/h air exchange",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "21",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "May–Jun (Kharif) & Nov–Dec (Rabi)",
    harvestWindow: "Aug–Dec & Feb–May",
    peakExportMonths: ["Jan", "Feb", "Mar", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["Jun", "Jul"],
    priceVolatilityNote:
      "Narayangaon and Nashik belts provide peak export volumes from September through March.",
  },
  {
    sku: "SG-VEG-POT-006",
    slug: "potato-exporter-india",
    legacySlug: "potatoes",
    name: "Fresh Potato",
    categorySlug: "fresh-vegetables",
    hsCode: "07019000",
    primaryKeyword: "potato exporter in india",
    monthlySearchVolume: 1900,
    seoTitle: "Fresh Potato Exporter in India | Table & Processing",
    metaDescription:
      "Export-grade fresh potato exporter in India supplying Kufri Jyoti, Laukar & Chipsona (45mm–85mm). Brushed, cured 25kg/50kg mesh bags, 29 MT per 40ft reefer.",
    h1Headline: "Export Quality Potato Supplier in India: Bulk Agricultural Exporter",
    originCluster: "Banaskantha (Deesa), Gujarat & Agra, Uttar Pradesh",
    varieties: [
      "Kufri Jyoti (Table)",
      "Kufri Laukar",
      "Kufri Chipsona-1 & 3 (Processing)",
      "Lady Rosetta (LR)",
    ],
    image: "/assets/products/fresh-potato.jpg",
    primaryGrade: "45mm–85mm Diameter (100g–250g tuber weight), Dry Matter > 19%",
    moistureTolerance: "Max 78%–80% internal moisture; 100% skin-set cured",
    purityAdmixture: "< 0.5% adhered soil (machine brushed); 0% greening or hollow heart",
    colorAppearance: "Smooth pale yellow/cream skin, shallow eyes, firm oval-round shape",
    brokenOrDefectLimit: "< 1.0% mechanical harvester cuts or scab",
    standardPackaging: "10kg, 25kg, 50kg PP Leno Mesh Bags or Jute Bags",
    container20ft: "14.5 MT per 20ft Reefer FCL",
    container40ft: "29 MT per 40ft HC Reefer FCL",
    transitClimateControl: "+4°C to +6°C (Table) / +8°C to +10°C (Processing), 85–90% RH",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "29",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Oct–Nov",
    harvestWindow: "Jan–Apr (Fresh) & Apr–Nov (CIPC Cold Storage)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    leanMonths: ["Oct", "Nov"],
    priceVolatilityNote:
      "Fresh Deesa harvest (Jan-Apr) carries tight cured skin and the year's lowest FOB rates.",
  },
  {
    sku: "SG-VEG-DOH-007",
    slug: "dehydrated-onion-garlic-exporter-india",
    legacySlug: "dehydrated-onion-garlic",
    name: "Dehydrated Onion & Garlic",
    categorySlug: "fresh-vegetables",
    hsCode: "07122000",
    primaryKeyword: "dehydrated onion exporter in india",
    monthlySearchVolume: 2100,
    seoTitle: "Dehydrated Onion & Garlic Exporter in India | Mahuva Bulk",
    metaDescription:
      "Bulk dehydrated white/red onion & garlic exporter in India (Mahuva origin). Kibbled flakes, minced, granules & 100-mesh powder. 24 MT per 40ft HC container.",
    h1Headline: "Dehydrated Onion & Garlic Exporter in India: Kibbled, Minced & Powder",
    originCluster: "Mahuva (Bhavnagar), Gujarat",
    varieties: [
      "Dehydrated White/Red/Pink Onion Flakes (Kibbled 8–15mm)",
      "Dehydrated Onion Minced (1–3mm) & Granules (0.5–1mm)",
      "Dehydrated Onion Powder (80–100 Mesh)",
      "Dehydrated Garlic Cloves, Granules & Powder (100 Mesh)",
    ],
    image: "/assets/products/dehydrated-onion-garlic.jpg",
    primaryGrade: "A-Grade Sortex Cleaned, Hot-Air Belt Dried",
    moistureTolerance: "Max 6.0% (Flakes/Minced) / Max 5.0% (Powder)",
    purityAdmixture: "> 99.8% purity; < 0.1% dark specks; Total Ash < 4.5%",
    colorAppearance: "Natural creamy white / rosy pink, pungent characteristic aroma",
    brokenOrDefectLimit: "0% foreign material; passed through 12,000 Gauss neodymium magnets",
    microbiologicalLimits:
      "TPC < 50,000 CFU/g; Coliforms < 100 CFU/g; Salmonella Absent/25g; Peroxidase Negative",
    standardPackaging:
      "14kg / 20kg / 25kg Double Food-Grade Poly-Bag inside 5-Ply Corrugated Carton",
    container20ft: "7.5 MT (Flakes) / 14 MT (Powder) per 20ft Dry FCL",
    container40ft: "16 MT (Flakes) / 25 MT (Powder/Granules) per 40ft HC Dry FCL",
    transitClimateControl:
      "Ambient dry container (< 25°C recommended), moisture-barrier inner poly liner",
    gatewayPorts: ["Mundra Port, Gujarat", "Pipavav Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Dry FCL)",
    sowingWindow: "Oct–Dec (Raw bulb crop)",
    harvestWindow: "Feb–Jun (Dehydration processing peak)",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    leanMonths: ["Dec", "Jan"],
    priceVolatilityNote:
      "18–24 month shelf life enables year-round fixed-price contract supply to EU, US, and Russian food processors.",
  },
  {
    sku: "SG-VEG-OKR-008",
    slug: "fresh-okra-lady-finger-exporter-india",
    legacySlug: "okra-drumsticks",
    name: "Fresh Okra (Lady Finger)",
    categorySlug: "fresh-vegetables",
    hsCode: "07099990",
    primaryKeyword: "okra exporter in india",
    monthlySearchVolume: 1300,
    seoTitle: "Fresh Okra Exporter in India | Tender Green Lady Finger",
    metaDescription:
      "Indian fresh okra (lady finger) exporter: tender 7-10cm dark green pods, pre-cooled at +7 C, 4kg/5kg vented cartons by air or 40ft reefer via JNPT. GST & IEC registered.",
    h1Headline: "Fresh Okra (Lady Finger) Exporter in India: Pre-Cooled Tender Pods",
    originCluster: "Nashik & Surat (Maharashtra–Gujarat Belt)",
    varieties: [
      "Arka Anamika",
      "Singo Hybrid Dark Green",
      "Baby Tender Okra (6cm–8cm)",
      "Pusa Sawani",
    ],
    image: "/assets/products/fresh-okra.jpg",
    primaryGrade: "7cm–10cm Length, Snap-Tender Fiber-Free Pods",
    moistureTolerance: "88%–90% natural moisture; forced-air pre-cooled within 4 hours of harvest",
    purityAdmixture: "100% hand-graded; 0% pod borer or scarred pods",
    colorAppearance: "Velvety five-ridged dark green pod, fresh green cap",
    brokenOrDefectLimit: "< 1.0% curved or bruised pods",
    standardPackaging: "4kg / 5kg Ventilated Corrugated Cartons with perforated food-grade liner",
    container20ft: "6.5 MT per 20ft Reefer FCL",
    container40ft: "13.5 MT per 40ft HC Reefer FCL / 1.5–5.0 MT Air Cargo",
    transitClimateControl: "+7°C to +9°C, 90–95% RH",
    gatewayPorts: ["Mumbai (BOM) & Ahmedabad (AMD) Air Cargo", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "13.5",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Jan–Feb (Summer) & Jun–Jul (Kharif)",
    harvestWindow: "Year-round continuous picking",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Oct", "Nov", "Dec"],
    leanMonths: ["Jul", "Aug"],
    priceVolatilityNote:
      "Daily air-cargo consolidations from BOM and DEL serve UK, EU, and GCC supermarket programs.",
  },
  {
    sku: "SG-VEG-DRM-009",
    slug: "drumstick-moringa-pods-exporter-india",
    name: "Fresh Drumsticks (Moringa Pods)",
    categorySlug: "fresh-vegetables",
    hsCode: "07099990",
    primaryKeyword: "drumstick exporter in india",
    monthlySearchVolume: 1100,
    seoTitle: "Fresh Drumstick (Moringa Pod) Exporter in India | PKM-1",
    metaDescription:
      "Bulk fresh drumstick (moringa pod) exporter in India. PKM-1 & Jaffna varieties (45cm–60cm), pre-cooled in 4kg/5kg boxes for GCC, UK, US & Canada buyers.",
    h1Headline: "Fresh Drumstick (Moringa Pods) Exporter in India: PKM-1 & Jaffna",
    originCluster: "Oddanchatram, Tamil Nadu & Solapur, Maharashtra",
    varieties: ["PKM-1 fleshy pod", "PKM-2", "Jaffna Long Drumstick", "Vadakkan"],
    image: "/assets/products/fresh-drumsticks.jpg",
    primaryGrade: "45cm–60cm Length, 12mm–18mm Thickness, Fleshy & Non-Woody",
    moistureTolerance: "84%–86% natural moisture, wax-sealed cut ends optional",
    purityAdmixture: "0% yellow or split pods; residue-tested for EU/UK BTOM",
    colorAppearance: "Uniform medium-to-dark green straight cylindrical pods",
    brokenOrDefectLimit: "< 1.0% bent or scarred pods",
    standardPackaging: "4kg / 5kg 5-Ply Long Ventilated Corrugated Cartons",
    container20ft: "7 MT per 20ft Reefer FCL",
    container40ft: "14 MT per 40ft HC Reefer FCL",
    transitClimateControl: "+8°C to +10°C, 85–90% RH",
    gatewayPorts: ["Chennai Port /Nhava Sheva (JNPT)", "Mumbai (BOM) & Chennai (MAA) Air Cargo"],
    eligibleQuantityValue: "14",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Jul–Oct (Perennial / Annual)",
    harvestWindow: "Feb–Jun (Main Peak) & Sep–Nov (Off-season)",
    peakExportMonths: ["Feb", "Mar", "Apr", "May", "Jun", "Sep", "Oct"],
    leanMonths: ["Dec", "Jan"],
    priceVolatilityNote:
      "Main harvest in Tamil Nadu and Maharashtra from February to June provides highest pod flesh-to-seed ratio.",
  },
  {
    sku: "SG-VEG-GAR-010",
    slug: "fresh-garlic-exporter-india",
    legacySlug: "garlic",
    name: "Fresh Garlic (White & Pink)",
    categorySlug: "fresh-vegetables",
    hsCode: "07032000",
    primaryKeyword: "garlic exporter in india",
    monthlySearchVolume: 1700,
    seoTitle: "Fresh Garlic Exporter in India | 40mm–55mm White Bulbs",
    metaDescription:
      "Indian fresh garlic exporter supplying Mandsaur & Kota high-allicin white & pink garlic bulbs (35mm–55mm+). Packed in 5kg–25kg mesh bags for FCL export.",
    h1Headline: "Fresh Garlic Exporter in India: High-Allicin White & Ooty Garlic",
    originCluster: "Mandsaur & Neemuch, Madhya Pradesh / Kota, Rajasthan",
    varieties: [
      "Yamuna Safed (G-1 / G-282)",
      "Ooty Hill Garlic",
      "Rajasthani Deshi White",
      "Single-Clove (Ek-Kali) Garlic",
    ],
    image: "/assets/products/fresh-garlic.jpg",
    primaryGrade: "35mm–45mm / 45mm–55mm+ Bulb Diameter (10–16 cloves per bulb)",
    moistureTolerance: "Max 62%–65% (Sun-cured dry outer wrapper, trimmed roots)",
    purityAdmixture: "< 0.3% soil/stem residue; 0% sprouted or spongy cloves",
    colorAppearance: "Tightly closed silvery-white or purple-streaked bulbs",
    brokenOrDefectLimit: "< 1.0% loose cloves or split outer tunic",
    standardPackaging: "5kg, 10kg, 20kg, 25kg Nylon Mesh Bags or 10kg Ventilated Cartons",
    container20ft: "13.5 MT per 20ft Dry/Reefer FCL",
    container40ft: "27–28 MT per 40ft HC Reefer FCL",
    transitClimateControl: "-1°C to +1°C, 60–65% RH, 15 CBM/h ventilation",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "28",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Oct–Nov",
    harvestWindow: "Feb–Apr",
    peakExportMonths: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Nov", "Dec"],
    priceVolatilityNote:
      "Indian garlic features 30–40% higher allicin and essential oil pungency than low-solids alternatives.",
  },
  {
    sku: "SG-VEG-CLB-011",
    slug: "cluster-beans-guar-exporter-india",
    legacySlug: "cluster-beans",
    name: "Fresh Cluster Beans (Guar Pods)",
    categorySlug: "fresh-vegetables",
    hsCode: "07089000",
    primaryKeyword: "cluster beans exporter in india",
    monthlySearchVolume: 750,
    seoTitle: "Fresh Cluster Beans (Guar) Exporter in India | Pusa Naubahar",
    metaDescription:
      "Fresh cluster beans (gawar phali) exporter in India. Tender stringless Pusa Naubahar pods pre-cooled in 4kg/5kg boxes for GCC, UK & European ethnic retail.",
    h1Headline: "Fresh Cluster Beans (Guar Pods) Exporter in India: Tender Class I",
    originCluster: "Gujarat & Western Maharashtra",
    varieties: ["Pusa Naubahar Single-Stem", "Anand Veg Guar", "Desi Tender Guar"],
    image: "/assets/products/cluster-beans.jpg",
    primaryGrade: "8cm–12cm Length, Stringless Tender Green Pods",
    moistureTolerance: "85%–88% natural moisture, hydro-cooled/forced-air cooled",
    purityAdmixture: "100% hand-sorted; free from over-mature seedy pods",
    colorAppearance: "Bright light-green flat straight pods",
    brokenOrDefectLimit: "< 1.0% wilted or russeted pods",
    standardPackaging: "4kg / 5kg 5-Ply Ventilated Corrugated Cartons",
    container20ft: "6 MT per 20ft Reefer FCL",
    container40ft: "12–13 MT per 40ft HC Reefer FCL / Air Cargo",
    transitClimateControl: "+7°C to +8°C, 90% RH",
    gatewayPorts: ["Mumbai (BOM) & Ahmedabad (AMD) Air Cargo", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "12",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Feb–Mar & Jun–Jul",
    harvestWindow: "Apr–Nov (Peak) & Year-round irrigated",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Sep", "Oct", "Nov"],
    leanMonths: ["Jan"],
    priceVolatilityNote:
      "Included in consolidated air-freight mixed vegetable pallets for daily GCC and UK dispatches.",
  },
  {
    sku: "SG-VEG-MIX-012",
    slug: "mixed-fresh-vegetables-exporter-india",
    legacySlug: "other-vegetables",
    name: "Assorted Export Vegetables (Gourds, Brinjal & Peas)",
    categorySlug: "fresh-vegetables",
    hsCode: "07099990",
    primaryKeyword: "fresh vegetables exporter in india",
    monthlySearchVolume: 3200,
    seoTitle: "Mixed Fresh Vegetables Exporter in India | Air & Sea FCL",
    metaDescription:
      "Consolidated Indian fresh vegetables exporter: bitter gourd (karela), bottle gourd (lauki), tindora, arvi, green peas & brinjal with NPPO phytosanitary clearance.",
    h1Headline: "Assorted Fresh Indian Vegetables Exporter: Consolidated Air & Reefer",
    originCluster: "Nashik, Pune & Surat Contract Farming Clusters",
    varieties: [
      "Bitter Gourd (Karela)",
      "Bottle Gourd (Lauki/Dudhi)",
      "Ivy Gourd (Tindora)",
      "Colocasia (Arvi)",
      "Eggplant (Brinjal) & Green Peas",
    ],
    image: "/assets/products/fresh-vegetables.jpg",
    primaryGrade: "Export Class I Super-Market Calibrated Grades",
    moistureTolerance: "Pre-cooled at packhouse within 4 hours of harvest",
    purityAdmixture: "0% soil, pest-free, line-by-line inspection at registered packhouses",
    colorAppearance: "Fresh turgid skin, variety-true color and uniform length",
    brokenOrDefectLimit: "< 1.0% transit bruising",
    standardPackaging: "4kg / 5kg Ventilated Corrugated Boxes (Custom SKU barcoded)",
    container20ft: "7 MT per 20ft Reefer FCL",
    container40ft: "14–16 MT per 40ft HC Reefer FCL / 1–5 MT Air Cargo Pallets",
    transitClimateControl: "+7°C to +9°C, 85–90% RH",
    gatewayPorts: ["Mumbai (BOM) Air Cargo", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "15",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Year-round staggered rotational cropping",
    harvestWindow: "365-day packhouse aggregation",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["Jul"],
    priceVolatilityNote:
      "Custom 15–25 SKU mixed vegetable consolidations reduce per-kg freight cost for supermarket importers.",
  },

  // ============================================================================
  // CATEGORY 2: FRESH FRUITS (9 Commodities)
  // ============================================================================
  {
    sku: "SG-FRT-COC-013",
    slug: "mature-coconut-exporter-india",
    legacySlug: "coconut-brown-husked",
    name: "Mature Brown Coconut (Semi-Husked)",
    categorySlug: "fresh-fruits",
    hsCode: "08011200",
    primaryKeyword: "coconut exporter in india",
    monthlySearchVolume: 5400,
    seoTitle: "Mature Coconut Exporter in India | Pollachi Semi-Husked | Sheshaan Global",
    metaDescription:
      'CDB-registered mature brown coconut exporter from India (Pollachi origin): 550g-650g semi-husked nuts, 12-13in circumference, 2,100 bags per 40ft container. FOB Cochin, Chennai or JNPT.',
    h1Headline: "Semi-Husked & Fully Husked Coconut Exporter in India",
    originCluster: "Pollachi, Tamil Nadu & Coastal Karnataka",
    varieties: [
      "Pollachi Tall Semi-Husked",
      "Fully Husked Brown Coconut",
      "Ball Copra Grade",
      "Tender Green Coconut",
    ],
    certifications: [
      "CDB Exporter Certificate",
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "Phytosanitary Certificate",
      "Fumigation Certificate",
    ],
    image: "/assets/products/mature-brown-coconut.jpg",
    primaryGrade: "550g–650g Weight / 12–13 Inch Circumference (Grade A Jumbo)",
    moistureTolerance: "Dense Copra (>12mm thick white kernel meat), sweet nut water intact",
    purityAdmixture: "Acoustic resonance sound-tested; 0% cracked shell, 0% germinated eyes",
    colorAppearance: "Golden-brown semi-husked shell with tuft intact over 3 soft eyes",
    brokenOrDefectLimit: "0% spoiled/waterless nuts (100% shake-tested prior to bagging)",
    standardPackaging: "25 Nuts per PP Woven / Leno Mesh Bag (~13kg–15kg gross weight)",
    container20ft: "1,000 Mesh Bags (25,000 Nuts / ~13.5 MT) per 20ft FCL",
    container40ft: "2,100 Mesh Bags (52,500 Nuts / ~28 MT) per 40ft HC Container",
    transitClimateControl:
      "+12°C to +14°C, 75–80% RH (Reefer) or Ventilated Dry FCL for short Gulf lanes",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Chennai Port / Tuticorin Port"],
    eligibleQuantityValue: "28",
    eligibleQuantityUnitText: "Metric Tons (2,100 Mesh Bags / 52,500 Nuts per 40ft HC)",
    sowingWindow: "Perennial Plantation Crop",
    harvestWindow: "Year-round 45-day harvesting cycle",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Aug", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["Jun", "Jul"],
    priceVolatilityNote:
      "Peak festival demand in GCC, Europe, and domestic markets occurs from August to November.",
  },
  {
    sku: "SG-FRT-BAN-014",
    slug: "cavendish-banana-exporter-india",
    legacySlug: "g9-banana",
    name: "Cavendish G9 Banana",
    categorySlug: "fresh-fruits",
    hsCode: "08039010",
    primaryKeyword: "banana exporter in india",
    monthlySearchVolume: 4200,
    seoTitle: "Cavendish Banana Exporter in India | G9 Green Fruit",
    metaDescription:
      "Export-grade Cavendish G9 banana exporter in India (Jalgaon & Solapur). 13.5kg net vacuum-packed cartons, 1,540 boxes per 40ft HC reefer to Dubai, Iran & Iraq.",
    h1Headline: "Cavendish G9 Banana Exporter in India: Cold-Chain Farm Sourcing",
    originCluster: "Jalgaon, Tembhurni (Solapur) & Baramati, Maharashtra",
    varieties: [
      "Grand Naine (G9 Cavendish) Class I",
      "4, 5 & 6 Hands per Carton",
      "Cluster Pack (7–9 Hands)",
    ],
    image: "/assets/products/cavendish-banana.jpg",
    primaryGrade: "Finger Length > 20cm (Pulp-to-Tip), Calibration 39–46 Grade (31mm–36mm)",
    moistureTolerance: "Green Hard Unripe Stage (Color Index 1–2), Shoot-age 10–11 weeks",
    purityAdmixture: "Alum & Thiabendazole/Azoxystrobin crown-treated; latex-free washed skin",
    colorAppearance: "Bright emerald green, angular-to-full three-quarter round fingers",
    brokenOrDefectLimit: "0% bruised, scarred, or sunburned hands",
    standardPackaging:
      "13.5kg Net (14.5kg Gross) 5-Ply Telescopic Carton with 0.04mm Poly Vacuum Bag & Ethylene Absorber",
    container20ft: "700 Cartons (~9.5 MT) per 20ft Reefer FCL",
    container40ft: "1,540 Cartons (20.8 MT Net, 20 Pallets x 77 Boxes) per 40ft HC Reefer FCL",
    transitClimateControl: "+13.3°C to +13.8°C Pulp Temp, 85–95% RH, 25–30 CBM/h ventilation",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "20.8",
    eligibleQuantityUnitText: "Metric Tons (1,540 Cartons per 40ft HC Reefer FCL)",
    sowingWindow: "Tissue-culture planting (Jun–Aug & Jan–Feb)",
    harvestWindow: "Year-round harvest (Peak Oct–May)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Oct", "Nov", "Dec"],
    leanMonths: ["Jul", "Aug"],
    priceVolatilityNote:
      "Solapur and Jalgaon tissue-culture clusters deliver 5–7 day sea transit from JNPT to Jebel Ali and Bandar Abbas.",
  },
  {
    sku: "SG-FRT-GRP-015",
    slug: "nashik-table-grapes-exporter-india",
    legacySlug: "grapes",
    name: "Nashik Seedless Table Grapes",
    categorySlug: "fresh-fruits",
    hsCode: "08061000",
    primaryKeyword: "grape exporter in india",
    monthlySearchVolume: 2800,
    seoTitle: "Nashik Table Grape Exporter in India | GlobalGAP",
    metaDescription:
      "Nashik table grape exporter from India: Thompson, Sonaka and Sharad Seedless (16mm-20mm+) in 5kg/8.2kg punnet cartons, 40ft CA reefer via JNPT. IEC & GST registered.",
    h1Headline: "Fresh Table Grapes Exporter in India: White & Black Seedless",
    originCluster: "Nashik, Sangli & Narayangaon, Maharashtra",
    varieties: [
      "Thompson Seedless",
      "Sonaka Elongated Seedless",
      "Sharad / Jumbo Black Seedless",
      "Flame / Crimson Red Seedless",
    ],
    certifications: [
      "GlobalG.A.P.",
      "Phytosanitary Certificate (NPPO India)",
      "EU-MRL Lab Report",
      "GST Registered (India)",
      "Phytosanitary Certificate",
    ],
    image: "/assets/products/nashik-grapes.jpg",
    primaryGrade: "16mm–18mm / 18mm–22mm Berry Diameter; TSS 16°–18°+ Brix; Bunch Weight 300g–600g",
    moistureTolerance:
      "Crisp turgid berries with green rachis/stems; SO2 dual-release pad protected",
    purityAdmixture: "100% GrapeNet farm-traceable; EU-MRL residue tested via NABL labs",
    colorAppearance: "Translucent amber-green (White) or jet black/ruby red with natural bloom",
    brokenOrDefectLimit: "< 0.5% berry shatter or split berries",
    standardPackaging:
      "5kg (10 x 500g Clamshell Punnets) or 4.5kg / 8.2kg Carry-Bag Cartons with SO2 Guard Pad",
    container20ft: "6.5 MT per 20ft Reefer FCL",
    container40ft: "13.5–15.5 MT (20 Euro Pallets / 2,400–3,000 Cartons) per 40ft HC Reefer FCL",
    transitClimateControl: "-0.5°C to +0.5°C Pulp Temp, 90–95% RH, 15 CBM/h ventilation",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "14.5",
    eligibleQuantityUnitText: "Metric Tons (20 Euro Pallets per 40ft HC Reefer FCL)",
    sowingWindow: "Oct–Nov (Forward Pruning)",
    harvestWindow: "Dec–Apr (Export Window to EU, UK, Russia & GCC)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr"],
    leanMonths: ["Jun", "Jul", "Aug", "Sep", "Oct"],
    priceVolatilityNote:
      "EU and UK retail contracts lock in during November–December ahead of the January–April Nashik harvest.",
  },
  {
    sku: "SG-FRT-POM-016",
    slug: "fresh-pomegranate-exporter-india",
    legacySlug: "pomegranate",
    name: "Fresh Bhagwa Pomegranate",
    categorySlug: "fresh-fruits",
    hsCode: "08109010",
    primaryKeyword: "pomegranate exporter in india",
    monthlySearchVolume: 2100,
    seoTitle: "Pomegranate Exporter in India | Bhagwa Fresh Fruit",
    metaDescription:
      "Bhagwa pomegranate exporter from India (Solapur & Nashik): soft-seeded ruby arils, 200g-350g+ fruit, 3.5kg cartons in 40ft reefer via JNPT. IEC & GST registered.",
    h1Headline: "Bhagwa Pomegranate Exporter in India: Direct Farm Origin Sourcing",
    originCluster: "Solapur, Sangola & Nashik, Maharashtra / Bhuj, Gujarat",
    varieties: ["Super Bhagwa (Saffron-Red Skin)", "Bhagwa Export Grade", "Ganesh", "Arakta"],
    certifications: [
      "DGFT IEC (Importer-Exporter Code)",
      "GlobalG.A.P.",
      "GST Registered (India)",
      "Phytosanitary Certificate",
    ],
    image: "/assets/products/bhagwa-pomegranate.jpg",
    primaryGrade: "200g–400g per Fruit (Counts: 8, 9, 10, 12, 14 per 3.5kg Box); TSS > 15.5° Brix",
    moistureTolerance: "Soft edible seed coat, deep ruby juice content > 55%, waxed glossy rind",
    purityAdmixture: "0% sunscald, bacterial blight, or internal browning",
    colorAppearance: "Glossy saffron-red leathery rind with blood-red sweet arils",
    brokenOrDefectLimit: "0% cracked rind or crown rot",
    standardPackaging:
      "3.5kg Net (4.0kg Gross) 5-Ply Open-Top Display Cartons with Foam Net & Xtend MAP Bag",
    container20ft: "7.5 MT per 20ft Reefer FCL",
    container40ft: "15.4 MT (4,400 Cartons on 20 Pallets) per 40ft HC Reefer FCL",
    transitClimateControl: "+5°C to +7°C, 90–95% RH, 15–20 CBM/h air exchange",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mumbai (BOM) Air Cargo"],
    eligibleQuantityValue: "15.4",
    eligibleQuantityUnitText: "Metric Tons (4,400 Cartons per 40ft HC Reefer FCL)",
    sowingWindow: "Mrig, Hasta & Ambia Bahar (3 crop cycles per year)",
    harvestWindow: "Year-round availability (Peak Aug–Mar)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Aug", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["May", "Jun"],
    priceVolatilityNote:
      "India is the only origin supplying fresh pomegranates 12 months a year across three Bahar flowering cycles.",
  },
  {
    sku: "SG-FRT-MNG-017",
    slug: "alphonso-mango-exporter-india",
    legacySlug: "mango",
    name: "Alphonso Mango (Ratnagiri & Devgad)",
    categorySlug: "fresh-fruits",
    hsCode: "08045020",
    primaryKeyword: "alphonso mango exporter in india",
    monthlySearchVolume: 3600,
    seoTitle: "Alphonso Mango Exporter in India | GI Ratnagiri & Devgad",
    metaDescription:
      "Alphonso mango exporter from India: hot-water & VHT-treated GI Ratnagiri and Devgad Hapus mangoes, 1-dozen/3kg boxes, CA reefer or air cargo via JNPT. IEC & GST registered.",
    h1Headline: "Alphonso Mango Exporter in India: GI-Tagged Ratnagiri & Devgad Hapus",
    originCluster: "Ratnagiri & Devgad (Konkan Belt), Maharashtra",
    varieties: [
      "GI Ratnagiri Alphonso (Hapus)",
      "GI Devgad Alphonso",
      "6, 9, 12 & 15 Count Cartons",
    ],
    certifications: [
      "Phytosanitary Certificate (NPPO India)",
      "Hot Water Treatment (HWT)",
      "Vapor Heat Treatment (VHT)",
      "Gamma Irradiation (USA)",
      "Phytosanitary Certificate",
    ],
    image: "/assets/products/alphonso-mango.jpg",
    primaryGrade: "220g–320g per Fruit (A+ Grade); TSS 18°–21° Brix; Non-Fibrous Saffron Pulp",
    moistureTolerance: "Harvested at 80% physiological maturity (Specific Gravity 1.01–1.02)",
    purityAdmixture: "100% desapped, HWT/VHT treated against fruit fly; 0% spongy tissue",
    colorAppearance: "Golden-yellow blush over green shoulder, intense aromatic fragrance",
    brokenOrDefectLimit: "0% sap burn or anthracnose spots",
    standardPackaging:
      "3.0kg / 3.5kg (9 or 12 Fruits) Ventilated Corrugated Box with Individual Foam Sleeves",
    container20ft: "7 MT per 20ft Controlled Atmosphere (CA) Reefer",
    container40ft: "14.5 MT per 40ft HC CA Reefer / 1.5–10 MT Air Cargo Consignments",
    transitClimateControl: "+12.5°C to +13.5°C, 85–90% RH, Controlled Atmosphere (3% O2, 5% CO2)",
    gatewayPorts: ["Mumbai (BOM) Air Cargo", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "14.5",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC CA Reefer / Air Cargo)",
    sowingWindow: "Flowering Nov–Jan",
    harvestWindow: "Mar–Jun",
    peakExportMonths: ["Mar", "Apr", "May", "Jun"],
    leanMonths: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
    priceVolatilityNote:
      "Strictly seasonal (March to June); pre-season air and CA-sea space bookings open in January.",
  },
  {
    sku: "SG-FRT-MNG-018",
    slug: "kesar-banganapalli-mango-exporter-india",
    name: "Kesar & Banganapalli Mango",
    categorySlug: "fresh-fruits",
    hsCode: "08045020",
    primaryKeyword: "mango exporter in india",
    monthlySearchVolume: 2900,
    seoTitle: "Kesar & Banganapalli Mango Exporter in India | Bulk Export",
    metaDescription:
      "Indian mango exporter supplying Gir Kesar, Banganapalli, Badami & Totapuri mangoes. HWT/VHT-treated at registered packhouses, 3kg/5kg cartons to GCC, UK, EU & USA.",
    h1Headline: "Indian Mango Exporter: Gir Kesar, Banganapalli & Totapuri Varieties",
    originCluster: "Junagadh (Gir), Gujarat & Krishna/Chittoor, Andhra Pradesh",
    varieties: ["Gir Kesar Mango", "Banganapalli (Benishan)", "Badami", "Totapuri & Langra"],
    image: "/assets/products/alphonso-mango.jpg",
    primaryGrade: "200g–350g per Fruit; TSS 17°–20° Brix",
    moistureTolerance: "Desapped, hot-water fungicidal bath (52°C for 5 mins), forced-air cooled",
    purityAdmixture: "registered packhouse processed; residue & quarantine compliant",
    colorAppearance:
      "Bright apricot-orange pulp (Kesar) / Golden oblique-oval fruit (Banganapalli)",
    brokenOrDefectLimit: "< 0.5% skin blemish",
    standardPackaging: "3kg, 4kg, 5kg 5-Ply Ventilated Corrugated Cartons with Foam Net",
    container20ft: "8 MT per 20ft CA Reefer",
    container40ft: "16 MT per 40ft HC CA Reefer / Air Freight Pallets",
    transitClimateControl: "+12°C to +13°C, 85–90% RH",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mumbai (BOM) & Ahmedabad (AMD) Air Cargo"],
    eligibleQuantityValue: "16",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC CA Reefer FCL)",
    sowingWindow: "Flowering Dec–Feb",
    harvestWindow: "Apr–Jul",
    peakExportMonths: ["Apr", "May", "Jun", "Jul"],
    leanMonths: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
    priceVolatilityNote:
      "Kesar and Banganapalli offer superior sea-freight resilience for 14–22 day reefer voyages to Europe and Gulf ports.",
  },
  {
    sku: "SG-FRT-LEM-019",
    slug: "fresh-lemon-lime-exporter-india",
    legacySlug: "lemon",
    name: "Fresh Indian Lemon & Kagzi Lime",
    categorySlug: "fresh-fruits",
    hsCode: "08055000",
    primaryKeyword: "lemon exporter in india",
    monthlySearchVolume: 1500,
    seoTitle: "Fresh Lemon & Lime Exporter in India | High-Juice Kagzi",
    metaDescription:
      "Bulk fresh Indian lemon & Kagzi lime exporter in India. High-juice (48%+), thin-skinned 35mm–50mm citrus packed in 6kg/8kg cartons for UAE, Saudi & Oman.",
    h1Headline: "Fresh Lemon & Kagzi Lime Exporter in India: High-Juice Citrus",
    originCluster: "Ahmednagar & Solapur, Maharashtra / Tenali, Andhra Pradesh",
    varieties: [
      "Kagzi Lime (Thin Paper Skin)",
      "Balaji Acid Lime",
      "Seedless Persian Tahiti Lime",
      "Eureka Lemon",
    ],
    image: "/assets/products/fresh-lemon.jpg",
    primaryGrade: "35mm–50mm Diameter (35g–55g per fruit); Juice Content > 48%; Acidity 6–7%",
    moistureTolerance: "Firm turgid rind, food-grade carnauba wax coated for moisture retention",
    purityAdmixture: "0% citrus canker or thorn punctures; machine-graded and washed",
    colorAppearance: "Greenish-yellow to bright lemon-yellow smooth thin peel",
    brokenOrDefectLimit: "< 1.0% oleocellosis or skin scarring",
    standardPackaging: "6kg / 7.5kg / 8kg Ventilated Corrugated Cartons or 10kg Mesh Bags",
    container20ft: "12 MT per 20ft Reefer FCL",
    container40ft: "24–25 MT per 40ft HC Reefer FCL",
    transitClimateControl: "+9°C to +11°C, 85–90% RH, 20 CBM/h ventilation",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Chennai Port, Tamil Nadu"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Perennial Orchard (3 Bahar flushes)",
    harvestWindow: "Year-round availability",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Oct", "Nov", "Dec"],
    leanMonths: ["Aug"],
    priceVolatilityNote:
      "Peak GCC Ramadan and summer beverage demand from February to June drives high-volume weekly FCL shipments.",
  },
  {
    sku: "SG-FRT-ORG-020",
    slug: "nagpur-orange-mandarin-exporter-india",
    legacySlug: "oranges",
    name: "Nagpur Mandarin & Kinnow Oranges",
    categorySlug: "fresh-fruits",
    hsCode: "08051000",
    primaryKeyword: "orange exporter in india",
    monthlySearchVolume: 1400,
    seoTitle: "Nagpur Orange & Kinnow Exporter in India | Fresh Citrus",
    metaDescription:
      "Export-grade Nagpur Mandarin & Punjab Kinnow orange exporter in India. Waxed, size-graded 60mm–80mm citrus in 10kg telescoping cartons for reefer FCL export.",
    h1Headline: "Nagpur Mandarin & Kinnow Orange Exporter in India: Bulk Citrus",
    originCluster: "Nagpur & Amravati, Maharashtra / Abohar, Punjab",
    varieties: ["GI Nagpur Mandarin (Santra)", "Punjab Kinnow High-Juice", "Mosambi (Sweet Lime)"],
    image: "/assets/products/nagpur-oranges.jpg",
    primaryGrade: "60mm–80mm Calibrated Diameter (Counts: 42, 48, 54, 60, 72 per 10kg Carton)",
    moistureTolerance: "Juice Recovery > 48%; TSS 10°–13° Brix; Sugar-Acid Ratio 12:1",
    purityAdmixture: "De-greened, washed, fungicidal waxed, and optical-sizer graded",
    colorAppearance: "Deep tangerine-orange glossy rind, easy-peel segments",
    brokenOrDefectLimit: "< 1.0% puffy fruit or stem-end rot",
    standardPackaging: "8kg / 10kg 5-Ply Telescopic Citrus Cartons with Tray Dividers",
    container20ft: "12.5 MT per 20ft Reefer FCL",
    container40ft: "25–26 MT per 40ft HC Reefer FCL",
    transitClimateControl: "+4°C to +6°C, 85–90% RH, 25 CBM/h air exchange",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "25",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Reefer FCL)",
    sowingWindow: "Perennial Citrus Orchards",
    harvestWindow: "Nov–Apr (Mrig/Winter Crop & Kinnow) & Sep–Nov (Ambia Crop)",
    peakExportMonths: ["Nov", "Dec", "Jan", "Feb", "Mar"],
    leanMonths: ["Jun", "Jul", "Aug"],
    priceVolatilityNote:
      "Winter Kinnow and Mrig Nagpur Mandarin crops (Dec–March) offer peak Brix and lowest sea-freight rates to Bangladesh, UAE, and Russia.",
  },
  {
    sku: "SG-FRT-TAM-021",
    slug: "tamarind-exporter-india",
    legacySlug: "tamarind",
    name: "Seedless Tamarind & Pulp",
    categorySlug: "fresh-fruits",
    hsCode: "08109020",
    primaryKeyword: "tamarind exporter in india",
    monthlySearchVolume: 1800,
    seoTitle: "Tamarind Exporter in India | Seedless Slabs & Concentrate",
    metaDescription:
      "Bulk Indian tamarind exporter supplying defibered seedless tamarind blocks, whole pods & paste (Brix 65°). Packed in 500g–25kg vacuum blocks, 24 MT per 20ft FCL.",
    h1Headline: "Seedless Tamarind & Pulp Exporter in India: Bulk Slabs & Paste",
    originCluster: "Tumkur, Karnataka / Krishnagiri, Tamil Nadu / Bastar, Chhattisgarh",
    varieties: [
      "Defibered Seedless Tamarind Slab",
      "Single-Seeded Sweet/Sour Tamarind",
      "Tamarind Paste Concentrate (60°–65° Brix)",
      "Whole Shell-Free Pods",
    ],
    image: "/assets/products/tamarind.jpg",
    primaryGrade: "99% Seedless & Defibered; Tartaric Acid 10%–14%",
    moistureTolerance: "Max 16%–18% (Compressed Slabs)",
    purityAdmixture: "< 0.5% shell/fiber fragments; 0% added sand or silica",
    colorAppearance: "Reddish-brown to rich dark mahogany pliable pulp",
    brokenOrDefectLimit: "< 1.0% residual seed count in seedless grade",
    standardPackaging:
      "200g, 500g, 1kg Retail Vacuum Bricks or 10kg / 25kg Poly-Lined Master Cartons",
    container20ft: "23–24 MT per 20ft Dry FCL",
    container40ft: "27 MT per 40ft HC Dry FCL",
    transitClimateControl:
      "Ambient dry container (Cool dry storage below 25°C preserves bright reddish color)",
    gatewayPorts: ["Chennai Port, Tamil Nadu", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Perennial Tree Crop (Flowering Apr–Jun)",
    harvestWindow: "Jan–Apr",
    peakExportMonths: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Oct", "Nov"],
    priceVolatilityNote:
      "Fresh golden-red harvest arrives in February–April; cold-stored slabs prevent Maillard darkening for year-round export.",
  },

  // ============================================================================
  // CATEGORY 3: SPICES & HERBS (13 Commodities)
  // ============================================================================
  {
    sku: "SG-SPC-CUM-022",
    slug: "cumin-seeds-jeera-exporter-india",
    legacySlug: "cumin",
    name: "Machine Cleaned Cumin Seeds (Jeera)",
    categorySlug: "spices-herbs",
    hsCode: "09093129",
    primaryKeyword: "cumin exporter in india",
    monthlySearchVolume: 4800,
    seoTitle: "Cumin Seeds Exporter in India | Machine Cleaned Jeera",
    metaDescription:
      "Unjha-sourced cumin seeds (jeera) exporter in India. Singapore 99% & Europe 99.5% Sortex cleaned grades, volatile oil >2.5%. 14 MT/20ft & 26 MT/40ft HC FCL.",
    h1Headline: "Cumin Seeds (Jeera) Exporter in India: 99% Singapore & 99.5% Europe Grades",
    originCluster: "Unjha, Gujarat & Jodhpur, Rajasthan",
    varieties: [
      "Europe Quality 99.5% Sortex Clean",
      "Singapore Quality 99% Machine Clean",
      "Gulf Quality 98%–99%",
      "Steam-Sterilized Ground Cumin Powder",
    ],
    certifications: [
      "Spices Board India Registered",
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "ASTA & EU-MRL Tested",
      "SGS Inspection",
    ],
    image: "/assets/products/cumin-seeds-jeera.jpg",
    primaryGrade: "99.0% (Singapore) / 99.5%–99.8% (Europe Sortex); Volatile Oil 2.5%–3.5%",
    moistureTolerance: "Max 9.0%",
    purityAdmixture: "99%–99.5% pure seed (< 0.5%–1.0% foreign matter); Acid Insoluble Ash < 1.5%",
    colorAppearance: "Uniform greyish-brown bold aromatic seeds",
    brokenOrDefectLimit: "< 1.5% immature/damaged seeds",
    microbiologicalLimits:
      "Aflatoxin Total < 10 ppb (B1 < 5 ppb); Salmonella Absent/25g; ETO-Free Steam Sterilized opt.",
    standardPackaging: "25kg, 50kg New PP Woven / Jute Bags or Multi-Wall Kraft Paper Bags",
    container20ft: "13–14 MT per 20ft Dry FCL",
    container40ft: "26–27 MT per 40ft HC Dry FCL",
    transitClimateControl:
      "Ambient dry container with kraft paper lining & desiccant bags; nitrogen flush optional",
    gatewayPorts: ["Mundra Port, Gujarat", "Pipavav Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "26",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Dry FCL)",
    sowingWindow: "Oct–Nov (Rabi Crop)",
    harvestWindow: "Feb–Apr",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    leanMonths: ["Dec", "Jan"],
    priceVolatilityNote:
      "Unjha APMC arrivals peak in March–April, setting the global benchmark price for annual spice supply contracts.",
  },
  {
    sku: "SG-SPC-TUR-023",
    slug: "turmeric-finger-powder-exporter-india",
    legacySlug: "turmeric",
    name: "Turmeric Finger, Bulb & High-Curcumin Powder",
    categorySlug: "spices-herbs",
    hsCode: "09103020",
    primaryKeyword: "turmeric exporter in india",
    monthlySearchVolume: 5100,
    seoTitle: "Turmeric Exporter in India | Salem & Rajapore Grade",
    metaDescription:
      "Leading turmeric exporter in India supplying Sangli Rajapore, Salem, Erode & Nizamabad double-polished fingers and 3%–5%+ curcumin powder. 18 MT per 20ft FCL.",
    h1Headline: "Turmeric Finger & Powder Exporter in India: High Curcumin Export",
    originCluster:
      "Sangli (GI Waigaon/Rajapore), Maharashtra / Erode & Salem, Tamil Nadu / Nizamabad, Telangana",
    varieties: [
      "Sangli Rajapore Finger (Curcumin 3.5%–4.5%)",
      "Salem & Erode Double-Polished Finger",
      "Nizamabad Europe Quality Finger & Bulb",
      "High-Curcumin Ground Turmeric Powder (3%–5.5% Curcumin)",
    ],
    image: "/assets/products/turmeric-finger-powder.jpg",
    primaryGrade: "Double Polished Bold Finger (>5cm length); Curcumin Content 2.5% to 5.5%+",
    moistureTolerance: "Max 10.0% (Whole Finger) / Max 9.0% (Ground Powder)",
    purityAdmixture: "< 0.5% foreign matter; 0% lead chromate or artificial Sudan dye",
    colorAppearance: "Deep golden-yellow to bright orange-yellow metallic fracture",
    brokenOrDefectLimit: "< 2.0% bulbs/pieces in whole finger grade (< 15mm)",
    microbiologicalLimits:
      "Aflatoxin < 10 ppb; Salmonella Absent/25g; Steam-sterilized 60–100 Mesh powder",
    standardPackaging: "25kg, 50kg New Jute / PP Woven Bags or 25kg Poly-Lined Kraft Paper Bags",
    container20ft: "17–18 MT per 20ft Dry FCL",
    container40ft: "27 MT per 40ft HC Dry FCL",
    transitClimateControl:
      "Ambient dry container with craft paper wall liner & silica gel desiccants",
    gatewayPorts: [
      "Nhava Sheva (JNPT), Mumbai",
      "Chennai Port, Tamil Nadu",
      "Mundra Port, Gujarat",
    ],
    eligibleQuantityValue: "18",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "May–Jul",
    harvestWindow: "Jan–Apr",
    peakExportMonths: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Nov", "Dec"],
    priceVolatilityNote:
      "Maharashtra (Sangli/Hingoli) and Erode new-crop arrivals in February–April offer maximum natural curcumin potency.",
  },
  {
    sku: "SG-SPC-DRC-024",
    slug: "dried-red-chilli-exporter-india",
    legacySlug: "dried-red-chillies",
    name: "Dried Red Chilli (Sannam S4, Teja S17 & Byadgi)",
    categorySlug: "spices-herbs",
    hsCode: "09042110",
    primaryKeyword: "chilli exporter in india",
    monthlySearchVolume: 3600,
    seoTitle: "Dried Red Chilli Exporter in India | Sannam S4 & Teja",
    metaDescription:
      "Bulk dried red chilli exporter in India (Guntur & Byadgi). Stemless & with-stem Teja S17 (SHU 75,000+), Sannam S4 & Byadgi high-ASTA chillies. Request FOB quote.",
    h1Headline: "Dried Red Chilli Exporter in India: Stem & Stemless Export Lines",
    originCluster: "Guntur, Andhra Pradesh & Byadgi, Karnataka",
    varieties: [
      "Teja S17 Fine (75,000–100,000 SHU)",
      "Guntur Sannam S4 / 334 (35,000–45,000 SHU)",
      "Byadgi Wrinkled (120–160 ASTA Color)",
      "273 Wrinkle & Crushed Chilli Flakes / Powder",
    ],
    image: "/assets/products/dried-red-chilli.jpg",
    primaryGrade: "Sortex Stemless / With-Stem; ASTA Color 40–160; Capsaicin SHU 15,000–100,000",
    moistureTolerance: "Max 11.0% (Whole Pods) / Max 9.0% (Powder/Flakes)",
    purityAdmixture: "< 1.0% foreign matter; < 2.0% loose seeds",
    colorAppearance: "Lustrous crimson-red to deep blood-red whole pods",
    brokenOrDefectLimit: "< 3.0% broken pods; 0% white/bleached pods in Sortex grade",
    microbiologicalLimits:
      "Aflatoxin < 10 ppb; Ochratoxin A compliant; 100% Sudan I–IV dye free (Spices Board tested)",
    standardPackaging: "10kg, 25kg Compressed Jute / PP Bags or 10kg Corrugated Cartons",
    container20ft: "6.5–7.5 MT (Uncompressed) / 12 MT (Baled) per 20ft Dry FCL",
    container40ft: "14–16 MT (Uncompressed) / 25 MT (Hydraulic Baled/Powder) per 40ft HC FCL",
    transitClimateControl: "Ambient dry container or +10°C Reefer for long-term color retention",
    gatewayPorts: [
      "Chennai Port / Krishnapatnam",
      "Nhava Sheva (JNPT), Mumbai",
      "Mundra Port, Gujarat",
    ],
    eligibleQuantityValue: "15",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC FCL)",
    sowingWindow: "Jul–Sep",
    harvestWindow: "Jan–Apr",
    peakExportMonths: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Oct", "Nov"],
    priceVolatilityNote:
      "Cold-storage stocks in Guntur ensure consistent ASTA color values throughout the year after the February–April harvest.",
  },
  {
    sku: "SG-SPC-COR-025",
    slug: "coriander-seeds-dhania-exporter-india",
    legacySlug: "coriander",
    name: "Coriander Seeds (Dhania)",
    categorySlug: "spices-herbs",
    hsCode: "09092190",
    primaryKeyword: "coriander seeds exporter in india",
    monthlySearchVolume: 2200,
    seoTitle: "Coriander Seeds Exporter in India | Eagle & Scooter Grade",
    metaDescription:
      "Machine-cleaned & Sortex coriander seeds (dhania) exporter in India. Eagle, Scooter & Badami grades, split dal & powder from Kota & Gondal. 20 MT per 40ft HC.",
    h1Headline: "Coriander Seeds (Dhania) Exporter in India: Eagle & Scooter Grades",
    originCluster: "Kota & Ramganj Mandi, Rajasthan / Gondal, Gujarat",
    varieties: [
      "Scooter Quality (Greenish-Yellow Bold)",
      "Eagle Quality (99% Sortex Clean)",
      "Badami Quality",
      "Split Coriander (Dhana Dal) & Ground Powder",
    ],
    image: "/assets/products/coriander-seeds.jpg",
    primaryGrade: "99.0%–99.5% Sortex Cleaned; Essential Oil (Linalool) > 0.35%",
    moistureTolerance: "Max 9.0%",
    purityAdmixture: "< 0.5%–1.0% foreign matter; splits < 3.0% in whole seed grade",
    colorAppearance: "Bright parrot-green to golden-yellow ribbed globular cremocarps",
    brokenOrDefectLimit: "< 3.0% natural splits; 0% weevil damage",
    standardPackaging: "20kg, 25kg, 40kg PP Woven / Jute Bags or Multi-Wall Paper Bags",
    container20ft: "10 MT per 20ft Dry FCL",
    container40ft: "20–21 MT per 40ft HC Dry FCL",
    transitClimateControl: "Ambient dry container, phosphine fumigated & craft paper lined",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "20",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Dry FCL)",
    sowingWindow: "Oct–Nov",
    harvestWindow: "Feb–Apr",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Dec", "Jan"],
    priceVolatilityNote:
      "Early March arrivals in Gondal and Kota provide the brightest natural green color prized by Middle East and Asian buyers.",
  },
  {
    sku: "SG-SPC-BPP-026",
    slug: "black-pepper-exporter-india",
    legacySlug: "black-pepper",
    name: "Malabar & Tellicherry Black Pepper",
    categorySlug: "spices-herbs",
    hsCode: "09041130",
    primaryKeyword: "black pepper exporter in india",
    monthlySearchVolume: 2900,
    seoTitle: "Black Pepper Exporter in India | Malabar Tellicherry",
    metaDescription:
      "Indian black pepper exporter supplying Malabar Garbled (MG1 550–600 g/L) & Tellicherry Garbled Extra Bold (TGEB) with high piperine (4.5%+). 15 MT per 20ft FCL.",
    h1Headline: "Malabar Black Pepper Exporter in India: High Piperine Whole Spice",
    originCluster: "Idukki & Wayanad, Kerala / Coorg (Kodagu), Karnataka",
    varieties: [
      "Malabar Garbled 1 (MG1 - 550 g/L & 570 g/L)",
      "Tellicherry Garbled Extra Bold (TGEB > 4.25mm & TGSEB > 4.75mm)",
      "500 g/L & 600 g/L Steam Sterilized",
      "Coarse Cracked & Fine Black Pepper Powder",
    ],
    image: "/assets/products/black-pepper.jpg",
    primaryGrade:
      "550 g/L to 600 g/L Bulk Density; Piperine Content 4.5%–6.0%; Volatile Oil > 2.5%",
    moistureTolerance: "Max 11.0%",
    purityAdmixture: "< 0.5% extraneous matter; Light Berries < 2.0%",
    colorAppearance: "Uniform jet-black to dark brown deeply wrinkled spherical berries",
    brokenOrDefectLimit: "< 1.0% pinheads or broken berries",
    microbiologicalLimits:
      "Steam-sterilized (ASTA Clean); Salmonella Absent/25g; E. coli < 10 CFU/g",
    standardPackaging: "25kg, 50kg Double Jute Bags or Poly-Lined Kraft Paper Bags",
    container20ft: "14–15 MT per 20ft Dry FCL",
    container40ft: "26–27 MT per 40ft HC Dry FCL",
    transitClimateControl: "Ambient dry container with desiccant blankets",
    gatewayPorts: ["Cochin Port, Kerala", "Nhava Sheva (JNPT), Mumbai", "Mangalore Port"],
    eligibleQuantityValue: "15",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Perennial Vine Crop (Monsoon flowering)",
    harvestWindow: "Dec–Mar",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    leanMonths: ["Sep", "Oct"],
    priceVolatilityNote:
      "Tellicherry & Malabar MG1 lots price at the top of the market for piperine content and terpene aroma.",
  },
  {
    sku: "SG-SPC-CRD-027",
    slug: "green-cardamom-exporter-india",
    legacySlug: "cardamom",
    name: "Idukki Green Cardamom (Small Cardamom)",
    categorySlug: "spices-herbs",
    hsCode: "09083120",
    primaryKeyword: "cardamom exporter in india",
    monthlySearchVolume: 2600,
    seoTitle: "Green Cardamom Exporter in India | 7mm–8mm Bold Idukki",
    metaDescription:
      "Export-grade Indian green cardamom (elaichi) exporter from Idukki, Kerala. 6.5mm, 7mm, 7.5mm & 8mm+ Alleppey Green Extra Bold pods in 5kg vacuum cartons.",
    h1Headline: "Green Cardamom Exporter in India: 7mm–8mm+ Idukki Bold Pods",
    originCluster: "Cardamom Hills (Idukki), Kerala",
    varieties: [
      "Alleppey Green Extra Bold (AGEB 8mm+)",
      "Alleppey Green Bold (AGB 7mm–8mm)",
      "6.5mm–7mm Food Service Grade",
      "Decorticated Cardamom Seeds & Powder",
    ],
    image: "/assets/products/spices-collection.jpg",
    primaryGrade: "8mm+ Extra Bold (435+ g/L) / 7mm–8mm Bold (415+ g/L); Volatile Oil 6%–8%",
    moistureTolerance: "Max 10.0% (Electric kiln-cured to lock chlorophyll)",
    purityAdmixture: "99.9% Sortex & hand-picked; 0% artificial green coloring",
    colorAppearance:
      "Deep parrot-green, plump three-sided closed capsules with black aromatic seeds",
    brokenOrDefectLimit: "< 1.0% open/split pods or thrips marks in AGEB grade",
    standardPackaging:
      "1kg, 2.5kg, 5kg Nitrogen-Flushed Foil Pouches (2 x 5kg = 10kg Master Carton)",
    container20ft: "10 MT per 20ft Dry/Reefer FCL",
    container40ft: "20 MT per 40ft HC FCL / Air Cargo Shipments",
    transitClimateControl: "Cool dry or +15°C Reefer / Air Cargo; light-proof foil barrier",
    gatewayPorts: ["Cochin Port, Kerala", "Cochin (COK) & Mumbai (BOM) Air Cargo"],
    eligibleQuantityValue: "10",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft FCL / Air Cargo Lots)",
    sowingWindow: "Perennial Shade-Grown Plantation",
    harvestWindow: "Aug–Feb (5 to 6 picking rounds)",
    peakExportMonths: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
    leanMonths: ["May", "Jun"],
    priceVolatilityNote:
      "Pre-Ramadan procurement from Saudi Arabia, UAE, and Kuwait peaks between October and February.",
  },
  {
    sku: "SG-SPC-FEN-028",
    slug: "fenugreek-seeds-methi-exporter-india",
    legacySlug: "fenugreek",
    name: "Fenugreek Seeds & Kasuri Methi",
    categorySlug: "spices-herbs",
    hsCode: "09109912",
    primaryKeyword: "fenugreek seeds exporter in india",
    monthlySearchVolume: 1200,
    seoTitle: "Fenugreek Seeds (Methi) Exporter in India | 99.5% Sortex",
    metaDescription:
      "Bulk Indian fenugreek seeds (methi dana) & Kasuri methi exporter from Rajasthan. 99.5% Sortex bold yellow seeds & saponin/galactomannan extraction grades.",
    h1Headline: "Fenugreek Seeds & Kasuri Methi Exporter in India: 99.5% Sortex",
    originCluster: "Bikaner, Kota & Nagaur, Rajasthan",
    varieties: [
      "Bold Yellow Fenugreek Seed (99.5% Sortex)",
      "Medium Machine-Cleaned Methi",
      "Nagaur Dehydrated Kasuri Methi Leaves",
      "Fine Ground Fenugreek Powder",
    ],
    image: "/assets/products/fenugreek-seeds.jpg",
    primaryGrade: "99.5% Sortex Clean Bold Seed; Saponin / Diosgenin Rich",
    moistureTolerance: "Max 9.5%",
    purityAdmixture: "< 0.5% foreign matter; Acid Insoluble Ash < 1.2%",
    colorAppearance: "Golden-amber hard rhomboidal seeds with maple-like aroma",
    brokenOrDefectLimit: "< 1.0% shriveled or dark seeds",
    standardPackaging: "25kg, 50kg PP Woven / Jute Bags or Multi-Wall Paper Bags",
    container20ft: "22–23 MT per 20ft Dry FCL",
    container40ft: "27 MT per 40ft HC Dry FCL",
    transitClimateControl: "Ambient dry container, fumigated with Aluminum Phosphide",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "23",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Oct–Nov",
    harvestWindow: "Mar–Apr",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    leanMonths: ["Jan"],
    priceVolatilityNote:
      "High density allows 23 MT stuffing in a single 20ft container, minimizing ocean freight per metric ton.",
  },
  {
    sku: "SG-SPC-GIN-029",
    slug: "fresh-dried-ginger-exporter-india",
    legacySlug: "ginger",
    name: "Fresh & Dried Ginger (Sonth)",
    categorySlug: "spices-herbs",
    hsCode: "09101110",
    primaryKeyword: "ginger exporter in india",
    monthlySearchVolume: 2300,
    seoTitle: "Fresh & Dry Ginger Exporter in India | High Oleoresin",
    metaDescription:
      "Indian fresh & dried ginger (sonth) exporter supplying Aurangabad, Wayanad & Northeast high-gingerol rhizomes. Washed fresh boxes & unbleached dry splits.",
    h1Headline: "Fresh & Dried Ginger Exporter in India: High-Oleoresin Rhizomes",
    originCluster:
      "Chhatrapati Sambhajinagar (Aurangabad), Maharashtra / Wayanad, Kerala / Shimoga, Karnataka",
    varieties: [
      "Fresh Washed Mature Ginger (150g–250g+ hands)",
      "Cochin Unbleached Whole Dry Ginger (Sonth)",
      "Sliced / Split Dry Ginger",
      "Steam-Sterilized Ginger Powder (80 Mesh)",
    ],
    image: "/assets/products/fresh-ginger.jpg",
    primaryGrade:
      "Fresh: 150g–250g+ Plump Rhizomes | Dry: Unbleached Garbled (Volatile Oil > 1.8%)",
    moistureTolerance: "Fresh: Cure-dried skin | Dry Ginger: Max 10.5%",
    purityAdmixture: "Fresh: < 0.5% soil (pressure washed) | Dry: > 99% purity, SO2 free",
    colorAppearance: "Buff-yellow smooth skin, pungent lemony-warm aroma, low fiber",
    brokenOrDefectLimit: "< 1.5% broken fingers",
    standardPackaging:
      "Fresh: 10kg/20kg Mesh Bags or PVC/Carton Boxes | Dry: 25kg/50kg Jute/PP Bags",
    container20ft: "Fresh: 13 MT (Reefer) | Dry: 13–14 MT (20ft Dry FCL)",
    container40ft: "Fresh: 26 MT (40ft HC Reefer) | Dry: 26 MT (40ft HC Dry FCL)",
    transitClimateControl: "Fresh: +12°C to +13°C, 85% RH, 20 CBM/h | Dry: Ambient dry",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Cochin Port, Kerala", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "26",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC FCL)",
    sowingWindow: "Apr–May",
    harvestWindow: "Dec–Apr (Mature High-Starch Crop)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    leanMonths: ["Aug", "Sep"],
    priceVolatilityNote:
      "Indian Cochin and Maharashtra ginger contains 2x higher gingerol and oleoresin than watery large-cell varieties.",
  },
  {
    sku: "SG-SPC-GPC-030",
    slug: "green-peppercorn-exporter-india",
    legacySlug: "green-peppercorn",
    name: "Fresh, Brined & Dehydrated Green Peppercorns",
    categorySlug: "spices-herbs",
    hsCode: "09041110",
    primaryKeyword: "green peppercorn exporter in india",
    monthlySearchVolume: 850,
    seoTitle: "Green Peppercorn Exporter in India | Dehydrated & Brined",
    metaDescription:
      "Bulk Indian green peppercorn exporter from Kerala & Karnataka. Air-dried/freeze-dried green pepper, brined peppercorns in drums & fresh clusters on spikes.",
    h1Headline: "Green Peppercorn Exporter in India: Dehydrated, Brined & Fresh",
    originCluster: "Wayanad & Idukki, Kerala / Chikmagalur, Karnataka",
    varieties: [
      "Dehydrated Green Pepper (DGP Grade A)",
      "Green Peppercorns in Brine (HDPE Drums / Cans)",
      "Freeze-Dried Green Peppercorns",
      "Fresh Green Pepper on Spikes (Air Cargo)",
    ],
    image: "/assets/products/green-peppercorn.jpg",
    primaryGrade: "4.0mm–4.75mm Uniform Green Berries; Rehydration Ratio 1:3.5 (DGP)",
    moistureTolerance: "Dehydrated: Max 8.0% | Brined: 8%–10% NaCl food-grade brine (pH < 4.2)",
    purityAdmixture: "99.5% purity; 0% black or pinhead berries",
    colorAppearance: "Natural olive-to-emerald green whole round berries, mild herbaceous heat",
    brokenOrDefectLimit: "< 1.5% broken skins",
    standardPackaging:
      "DGP: 10kg/12kg Poly-Lined Cartons | Brine: 20kg/150kg Food-Grade HDPE Drums",
    container20ft: "DGP: 5.5 MT | Brine Drums: 16 MT per 20ft FCL",
    container40ft: "DGP: 12 MT | Brine Drums: 25 MT per 40ft HC FCL",
    transitClimateControl: "Ambient dry container (Cool storage preserves chlorophyll green color)",
    gatewayPorts: ["Cochin Port, Kerala", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "16",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft FCL)",
    sowingWindow: "Perennial Plantation",
    harvestWindow: "Oct–Jan (Early unripe berry harvest)",
    peakExportMonths: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
    leanMonths: ["Jul", "Aug"],
    priceVolatilityNote:
      "Harvested at the tender immature stage from November to January for European charcuterie, sauce, and HORECA processors.",
  },
  {
    sku: "SG-SPC-CRL-031",
    slug: "curry-leaves-exporter-india",
    legacySlug: "curry-leaves",
    name: "Fresh & Dehydrated Curry Leaves",
    categorySlug: "spices-herbs",
    hsCode: "09109990",
    primaryKeyword: "curry leaves exporter in india",
    monthlySearchVolume: 900,
    seoTitle: "Curry Leaves Exporter in India | Dehydrated & Fresh",
    metaDescription:
      "Indian curry leaves exporter: shade-dried machine-cleaned dehydrated leaves and powder, residue-tested fresh lines, 1kg-5kg vacuum packs, 20ft/40ft FCL via JNPT or Chennai.",
    h1Headline: "Curry Leaves Exporter in India: Shade-Dried, Powder & Fresh",
    originCluster: "Coimbatore, Tamil Nadu / Guntur, Andhra Pradesh / Nashik, Maharashtra",
    varieties: [
      "Shade-Dried Whole Dehydrated Curry Leaves (Sortex)",
      "Sterilized Curry Leaf Powder (80–100 Mesh)",
      "Residue-Free Fresh Curry Leaves (Air Freight)",
    ],
    image: "/assets/products/curry-leaves.jpg",
    primaryGrade: "Sortex Whole Green Leaflets; Essential Oil > 0.4%",
    moistureTolerance: "Dehydrated: Max 7.0% (Crisp green leaf)",
    purityAdmixture: "> 99.5% pure leaflet (< 0.5% petiole/stems); 0% yellow/brown leaves",
    colorAppearance: "Rich forest green aromatic pinnate leaflets",
    brokenOrDefectLimit: "< 3.0% crushed leaves in whole dehydrated grade",
    microbiologicalLimits:
      "EU-MRL pesticide compliant; Salmonella Absent/25g; Steam-sterilized option",
    standardPackaging: "10kg / 15kg Double Poly-Lined 5-Ply Master Cartons",
    container20ft: "4.5–5.0 MT (Whole Leaves) / 12 MT (Powder) per 20ft Dry FCL",
    container40ft: "10–11 MT (Whole Leaves) / 24 MT (Powder) per 40ft HC FCL",
    transitClimateControl: "Ambient dry container (Protected from direct sunlight and humidity)",
    gatewayPorts: [
      "Chennai Port, Tamil Nadu",
      "Nhava Sheva (JNPT), Mumbai",
      "Mumbai (BOM) Air Cargo",
    ],
    eligibleQuantityValue: "10",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC FCL)",
    sowingWindow: "Perennial Shrub",
    harvestWindow: "Year-round (4 cuttings per year)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["Jul"],
    priceVolatilityNote:
      "Shade-drying in temperature-controlled chambers retains 95% of volatile carbazole alkaloids and natural green color.",
  },
  {
    sku: "SG-SPC-MAS-032",
    slug: "blended-spices-masala-exporter-india",
    legacySlug: "spices-masalas",
    name: "Ground & Blended Indian Masalas",
    categorySlug: "spices-herbs",
    hsCode: "09109100",
    primaryKeyword: "spices exporter in india",
    monthlySearchVolume: 9900,
    seoTitle: "Spice Exports from India | Sheshaan Global",
    metaDescription:
      "Leading spices exporter in India supplying cryogenic-ground & steam-sterilized Curry Powder, Garam Masala, Ras El Hanout & custom HORECA/retail private labels.",
    h1Headline: "Leading Spices Exporter in India: Whole, Ground & Blended Spices",
    originCluster: "Navi Mumbai & Sangli, Maharashtra / Unjha, Gujarat",
    varieties: [
      "Madras Curry Powder (Mild & Hot)",
      "Garam Masala & Biryani Masala",
      "GCC Arabic Baharat / Kabsa Blends",
      "Single-Origin Cryo-Ground Powders (60–100 Mesh)",
    ],
    image: "/assets/products/spices-collection.jpg",
    primaryGrade: "Cryogenic / Cold-Milled 60–100 Mesh; Steam-Sterilized (ETO-Free)",
    moistureTolerance: "Max 8.5%",
    purityAdmixture:
      "100% pure spice blend; 0% anti-caking fillers, artificial colors, or MSG (unless specified)",
    colorAppearance: "Vibrant natural spice hue with locked-in volatile oil profile",
    brokenOrDefectLimit: "Passed through 100-mesh sifter and 12,000 Gauss magnetic trap",
    microbiologicalLimits:
      "TPC < 10,000 CFU/g; Yeast & Mold < 100 CFU/g; Salmonella Absent/25g; Aflatoxin < 5 ppb",
    standardPackaging:
      "25kg Bulk Poly-Lined Kraft Bags / 100g, 200g, 500g, 1kg Private-Label Pouches & PET Jars",
    container20ft: "15–16 MT per 20ft Dry FCL",
    container40ft: "25–26 MT per 40ft HC Dry FCL",
    transitClimateControl: "Ambient dry container with multi-layer aluminum/poly moisture barrier",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "16",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Multi-crop raw spice procurement in Q1",
    harvestWindow: "Year-round ISO 22000 / HACCP blending & milling",
    peakExportMonths: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    leanMonths: [],
    priceVolatilityNote:
      "Custom recipe formulation and multilingual retail private labeling (English, Arabic, French, German) available with low MOQs.",
  },
  {
    sku: "SG-SPC-TEA-033",
    slug: "indian-tea-exporter-india",
    legacySlug: "tea",
    name: "Indian Tea (Assam CTC, Darjeeling & Nilgiri)",
    categorySlug: "spices-herbs",
    hsCode: "09024020",
    primaryKeyword: "tea exporter in india",
    monthlySearchVolume: 3100,
    seoTitle: "Indian Tea Exporter | Assam CTC, Orthodox & Darjeeling",
    metaDescription:
      "Bulk Indian black & green tea exporter supplying Assam CTC (BP, BOP, BOPSM, PD), Orthodox FTGFOP1 & Nilgiri teas in 35kg multi-wall sacks for global blenders.",
    h1Headline: "Indian Tea Exporter: Assam CTC, Darjeeling Orthodox & Nilgiri Bulk Tea",
    originCluster: "Dibrugarh & Jorhat, Assam / Darjeeling, West Bengal / Nilgiris, Tamil Nadu",
    varieties: [
      "Assam CTC (BP, BOP, BOPSM, OF, PD)",
      "Assam & Darjeeling Orthodox (FTGFOP1, TGFOP, FBOP)",
      "Nilgiri High-Grown Fragrant Black Tea",
      "Masala Chai & Cardamom Tea Blends",
    ],
    image: "/assets/products/indian-tea.jpg",
    primaryGrade:
      "Primary Garden Fresh CTC & Orthodox Leaf Grades; High Theaflavin & Liquor Brightness",
    moistureTolerance: "Max 6.0% (At time of garden/warehouse packing)",
    purityAdmixture: "100% Camellia sinensis; Total Ash 4%–8%; Water Extract > 38%",
    colorAppearance:
      "Evenly granulated black-brown CTC pearls or well-twisted wiry orthodox leaves with golden tips",
    brokenOrDefectLimit: "0% stalk/fiber in primary grades; ISO 3720 compliant",
    standardPackaging:
      "30kg / 35kg Aluminum-Foil Lined Multi-Wall Paper Sacks or PP Woven Bags; Private-Label Cartons",
    container20ft: "11–12 MT (CTC) / 9 MT (Orthodox) per 20ft Dry FCL",
    container40ft: "23–24 MT (CTC) / 19 MT (Orthodox) per 40ft HC Dry FCL",
    transitClimateControl: "Odor-free food-grade dry container lined with kraft paper",
    gatewayPorts: ["Kolkata Port / Haldia", "Nhava Sheva (JNPT), Mumbai", "Cochin Port, Kerala"],
    eligibleQuantityValue: "23",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Dry FCL)",
    sowingWindow: "Perennial Tea Estate Bush",
    harvestWindow: "Mar–Apr (First Flush), May–Jun (Second Flush), Jul–Nov (Monsoon/Autumn Flush)",
    peakExportMonths: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    leanMonths: ["Jan", "Feb"],
    priceVolatilityNote:
      "Second Flush (May–June) Assam and Darjeeling teas deliver peak malty cup strength and muscatel aroma.",
  },
  {
    sku: "SG-SPC-COF-034",
    slug: "indian-coffee-beans-exporter-india",
    legacySlug: "coffee",
    name: "Indian Green Coffee Beans (Arabica & Robusta)",
    categorySlug: "spices-herbs",
    hsCode: "09011111",
    primaryKeyword: "coffee beans exporter in india",
    monthlySearchVolume: 2400,
    seoTitle: "Indian Coffee Beans Exporter | Arabica Plantation & Robusta",
    metaDescription:
      "Specialty Indian green coffee beans exporter from Chikmagalur & Coorg. Arabica Plantation AA/A, Robusta Kaapi Royale, Cherry AA & GI Monsooned Malabar in 60kg bags.",
    h1Headline: "Indian Green Coffee Beans Exporter: Arabica, Robusta & Monsooned Malabar",
    originCluster: "Chikmagalur & Coorg (Kodagu), Karnataka / Wayanad, Kerala",
    varieties: [
      "Arabica Plantation AA & A (Washed)",
      "Robusta Parchment AB (Kaapi Royale)",
      "Robusta Cherry AA & AB",
      "GI Monsooned Malabar AA",
    ],
    image: "/assets/products/indian-coffee-beans.jpg",
    primaryGrade:
      "Screen 17/18 (AA / Kaapi Royale) & Screen 15/16 (A / AB); Specialty Cup Score 82+",
    moistureTolerance: "10.5%–12.0% (Water Activity aw < 0.65)",
    purityAdmixture: "Zero primary defects; electronic color-sorted & gravity-table graded",
    colorAppearance:
      "Bluish-green (Washed Arabica), Golden-brown (Robusta Cherry), Pale Gold (Monsooned Malabar)",
    brokenOrDefectLimit: "< 1% PB/broken beans in AA grade (Coffee Board of India standards)",
    standardPackaging:
      "60kg New Jute Bags with GrainPro / Ecotact Hermetic High-Barrier Inner Liner",
    container20ft: "19.2 MT (320 Bags x 60kg) per 20ft Dry FCL",
    container40ft: "26.4 MT (440 Bags x 60kg) per 40ft Dry FCL",
    transitClimateControl:
      "Ambient dry container with kraft paper liner & container moisture poles",
    gatewayPorts: ["Mangalore Port, Karnataka", "Cochin Port, Kerala", "Chennai Port"],
    eligibleQuantityValue: "19.2",
    eligibleQuantityUnitText: "Metric Tons (320 Bags x 60kg per 20ft Dry FCL)",
    sowingWindow: "Shade-Grown Estate Crop (Blossom showers Feb–Mar)",
    harvestWindow: "Nov–Feb (Arabica) & Jan–Mar (Robusta)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Oct"],
    priceVolatilityNote:
      "Indian shade-grown Robusta Kaapi Royale and Monsooned Malabar are globally prized by Italian and European espresso roasters for thick crema and low acidity.",
  },

  // ============================================================================
  // CATEGORY 4: GRAINS & PULSES (13 Commodities)
  // ============================================================================
  {
    sku: "SG-GRN-BAS-035",
    slug: "basmati-rice-exporter-india",
    legacySlug: "premium-rice",
    name: "1121 & 1509 Basmati Rice",
    categorySlug: "grains-pulses",
    hsCode: "10063020",
    primaryKeyword: "basmati rice exporter in india",
    monthlySearchVolume: 8100,
    seoTitle: "Basmati Rice Exporter in India | 1121 & 1509 Varieties",
    metaDescription:
      "Indian basmati rice exporter: 1121 Steam, White/Golden Sella and 1509 (8.35mm AGL, <1% broken), 12-24 month aged crop, 25 MT per 20ft FCL via Mundra. FOB, CFR or CIF. GST & IEC registered.",
    h1Headline: "1121, 1509 & Traditional Basmati Rice Exporter in India",
    originCluster: "Karnal & Kurukshetra, Haryana / Amritsar, Punjab (Indo-Gangetic Rice Belt)",
    varieties: [
      "1121 Steam Basmati Rice (8.35mm+ average grain length)",
      "1121 Golden Sella & White Creamy Sella (Parboiled)",
      "1509 Steam & Sella Basmati Rice (8.30mm+)",
      "Pusa 1401, Sugandha & Sharbati Basmati Lines",
    ],
    certifications: [
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "ISO 22000 & HACCP",
      "SGS Pre-Shipment Inspection",
      "EU Tricyclazole MRL < 0.01 mg/kg",
    ],
    image: "/assets/products/basmati-rice-1121.jpg",
    primaryGrade:
      "8.35mm–8.40mm Pre-Cooked Grain Length (2.0x+ Post-Cooked Elongation up to 18mm–22mm)",
    moistureTolerance: "Max 12.0%–12.5% (12–24 Months Aged Crop)",
    purityAdmixture:
      "> 95% Varietal Purity; Double Sortex & Silky Polished; 0% Paddy/Foreign Matter",
    colorAppearance: "Translucent pearl white (Steam/Raw) or uniform golden/creamy amber (Sella)",
    brokenOrDefectLimit: "< 1.0% Broken Kernels; Chalky grains < 2.0%; Damaged/Discolored < 0.5%",
    microbiologicalLimits:
      "Aflatoxin < 4 ppb; Ochratoxin < 3 ppb; Heavy metals & EU/US FDA pesticide compliant",
    standardPackaging:
      "5kg, 10kg, 20kg, 25kg, 40kg Non-Woven, BOPP Laminated, Jute, or Cotton Zip-Lock Bags",
    container20ft: "24–25 MT per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft Dry FCL",
    transitClimateControl:
      "Ambient dry container, kraft paper lined & methyl bromide / phosphine fumigated",
    gatewayPorts: ["Mundra Port, Gujarat", "Kandla Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "25",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Jun–Jul (Kharif Paddy)",
    harvestWindow: "Oct–Dec",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Oct", "Nov", "Dec"],
    leanMonths: ["Aug"],
    priceVolatilityNote:
      "New crop paddy arrives in October–November; 12-month aged inventory is maintained year-round for HORECA and royal catering buyers.",
  },
  {
    sku: "SG-GRN-NBR-036",
    slug: "non-basmati-rice-exporter-india",
    name: "Non-Basmati Rice (IR64, Sona Masoori & Swarna)",
    categorySlug: "grains-pulses",
    hsCode: "10063010",
    primaryKeyword: "rice exporter in india",
    monthlySearchVolume: 14800,
    seoTitle: "Rice Exporter in India | Basmati & Non-Basmati Supplier",
    metaDescription:
      "Bulk Indian non-basmati rice exporter supplying IR64 Parboiled (5% broken), Sona Masoori, PR11, Matta & Swarna rice. 25 MT per 20ft FCL to Africa, GCC & Asia.",
    h1Headline: "Indian Rice Exporter: Aged 1121 Basmati & Non-Basmati Lines",
    originCluster: "Andhra Pradesh, Telangana, Chhattisgarh & West Bengal",
    varieties: [
      "IR64 Parboiled & Raw Rice (5% & 25% Broken)",
      "Sona Masoori Steam & Raw (BPT 5204)",
      "PR11 / PR14 Long-Grain Non-Basmati (6.8mm+)",
      "Swarna (MTU 7029), Ponni & Palakkad Matta Rice",
    ],
    image: "/assets/products/basmati-rice-1121.jpg",
    primaryGrade:
      "5% Max Broken (Sortex Silky Polished); Grain Length 5.2mm (Sona Masoori) to 6.9mm (PR11)",
    moistureTolerance: "Max 13.5%–14.0%",
    purityAdmixture: "> 99.5% Sortex Purity; Foreign Matter < 0.1%; Red/Streaked < 0.5%",
    colorAppearance: "Bright white raw or golden parboiled uniform kernels",
    brokenOrDefectLimit: "5% Max Broken (or 10% / 25% broken per tender specification)",
    standardPackaging: "25kg, 50kg PP Woven Bags or 5kg, 10kg, 20kg BOPP / Non-Woven Retail Sacks",
    container20ft: "25–26 MT per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft Dry FCL",
    transitClimateControl:
      "Ambient dry container with kraft paper liner & fumigation certification",
    gatewayPorts: [
      "Kakinada / Krishnapatnam Port",
      "Mundra Port, Gujarat",
      "Nhava Sheva (JNPT), Mumbai",
    ],
    eligibleQuantityValue: "25",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Jun–Jul (Kharif) & Nov–Dec (Rabi)",
    harvestWindow: "Oct–Dec (Kharif) & Mar–May (Rabi)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Nov", "Dec"],
    leanMonths: ["Aug", "Sep"],
    priceVolatilityNote:
      "Two annual harvest cycles (Kharif and Rabi) ensure high-volume FCL availability for West African, Middle Eastern, and Southeast Asian tenders.",
  },
  {
    sku: "SG-GRN-WHT-037",
    slug: "milling-wheat-exporter-india",
    legacySlug: "wheat",
    name: "Milling & Durum Wheat (Sharbati & Lokwan)",
    categorySlug: "grains-pulses",
    hsCode: "10019910",
    primaryKeyword: "wheat exporter in india",
    monthlySearchVolume: 4400,
    seoTitle: "Milling Wheat Exporter in India | Sharbati & Tukdi",
    metaDescription:
      "Indian milling & durum wheat exporter supplying MP Sharbati, Gujarat Lokwan & Tukdi wheat (Protein 11.5%–13%, Test Weight >78 kg/hl) in 50kg PP bags or bulk FCL.",
    h1Headline: "Milling & Durum Wheat Exporter in India: Bulk Grain Shipments",
    originCluster: "Sehore & Vidisha, Madhya Pradesh / Saurashtra, Gujarat / Kota, Rajasthan",
    varieties: [
      "MP Sharbati Golden Wheat",
      "Gujarat Lokwan & Tukdi Wheat",
      "Indian Amber Durum Wheat (Semolina Grade)",
      " Sortex Cleaned Milling Wheat",
    ],
    image: "/assets/products/milling-wheat.jpg",
    primaryGrade:
      "Test Weight > 78 kg/hl; Protein 11.5%–13.5% (Dry Basis); Wet Gluten > 28%; Falling Number > 320 sec",
    moistureTolerance: "Max 12.0%",
    purityAdmixture: "Foreign Matter < 0.5%; Other Food Grains < 1.0%",
    colorAppearance: "Lustrous golden-amber hard vitreous kernels",
    brokenOrDefectLimit: "< 2.0% broken/shriveled kernels; 0% ergot or live weevils",
    standardPackaging: "25kg, 50kg New PP Woven / Jute Bags or Bulk-in-Container with Liner",
    container20ft: "25–26 MT per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container, phosphine fumigated (7-day exposure)",
    gatewayPorts: ["Mundra Port, Gujarat", "Kandla Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "25",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Nov–Dec (Rabi Season)",
    harvestWindow: "Mar–May",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul"],
    leanMonths: ["Dec", "Jan"],
    priceVolatilityNote:
      "Export consignments are subject to prevailing DGFT policy windows and bilateral government/humanitarian quotas; forward milling contracts available.",
  },
  {
    sku: "SG-GRN-MAZ-038",
    slug: "yellow-maize-corn-exporter-india",
    legacySlug: "maize-corn",
    name: "Non-GMO Yellow Maize (Corn)",
    categorySlug: "grains-pulses",
    hsCode: "10059000",
    primaryKeyword: "maize exporter in india",
    monthlySearchVolume: 3500,
    seoTitle: "Yellow Maize (Corn) Exporter in India | Non-GMO Feed & Food",
    metaDescription:
      "Bulk Non-GMO yellow maize (corn) exporter in India. Poultry feed & human food grades, <14% moisture, aflatoxin <20 ppb. 25 MT per 20ft FCL to Vietnam & Malaysia.",
    h1Headline: "Yellow Maize (Corn) Exporter in India: Non-GMO Feed & Food Grade",
    originCluster: "Davangere, Karnataka / Nizamabad, Telangana / Chhindwara, MP / Bihar",
    varieties: [
      "Non-GMO Yellow Maize (Poultry & Cattle Feed Grade)",
      "Sortex Human Consumption / Starch Grade Maize",
      "White Maize (Corn)",
    ],
    image: "/assets/products/grains-collection.jpg",
    primaryGrade: "100% Non-GMO; Protein 8.5%–10%; Starch > 65%; Test Weight > 72 kg/hl",
    moistureTolerance: "Max 13.5%–14.0% (Sun & Mechanical Dryer Cured)",
    purityAdmixture: "Foreign Matter < 1.0%; Purity > 99.0%",
    colorAppearance: "Bright orange-yellow dent/flint kernels, free from mold or musty odor",
    brokenOrDefectLimit: "Broken kernels < 2.0%; Damaged/Discolored < 2.5%",
    microbiologicalLimits:
      "Aflatoxin < 20 ppb (Feed Grade) / < 10 ppb (Food Grade); SGS certified Non-GMO",
    standardPackaging: "50kg New PP Woven Bags or Bulk-in-Container with Food-Grade Liner",
    container20ft: "24–25 MT per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container, fumigated with Aluminum Phosphide (56%)",
    gatewayPorts: [
      "Chennai / Visakhapatnam / Kakinada",
      "Nhava Sheva (JNPT), Mumbai",
      "Mundra Port, Gujarat",
    ],
    eligibleQuantityValue: "25",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Jun–Jul (Kharif) & Oct–Nov (Rabi)",
    harvestWindow: "Oct–Dec (Kharif) & Mar–Jun (Rabi Bihar/South Crop)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Nov", "Dec"],
    leanMonths: ["Aug"],
    priceVolatilityNote:
      "India’s strict Non-GMO cultivation makes Indian yellow maize a preferred clean-label input for Asian, GCC, and European feed and starch mills.",
  },
  {
    sku: "SG-GRN-CHK-039",
    slug: "kabuli-chickpeas-exporter-india",
    legacySlug: "chickpeas",
    name: "Kabuli Chickpeas & Desi Chana",
    categorySlug: "grains-pulses",
    hsCode: "07132010",
    primaryKeyword: "chickpeas exporter in india",
    monthlySearchVolume: 3100,
    seoTitle: "Kabuli Chickpeas Exporter in India | 8mm–12mm Chana",
    metaDescription:
      "Leading Kabuli chickpeas (garbanzo beans) & Desi chana exporter in India. Calibrated 42/44, 44/46 & 58/60 counts (8mm–12mm), 99.5% Sortex clean, 24 MT/20ft FCL.",
    h1Headline: "Kabuli Chickpeas & Desi Chana Exporter in India: Bulk Pulses",
    originCluster: "Indore & Bhopal, Madhya Pradesh / Jalgaon & Akola, Maharashtra",
    varieties: [
      "Kabuli Chickpeas Bold 42/44 & 44/46 Counts/oz (10mm–12mm)",
      "Kabuli Chickpeas Medium 58/60 & 60/62 Counts/oz (8mm–9mm)",
      "Desi Brown Chickpeas (Kala Chana)",
      "Roasted Split Chickpeas (Dalia / Roasted Gram)",
    ],
    image: "/assets/products/kabuli-chickpeas.jpg",
    primaryGrade: "42/44, 44/46, 58/60 Counts per Ounce (8mm to 12mm Screen Calibration)",
    moistureTolerance: "Max 11.5%–12.0%",
    purityAdmixture: "> 99.5% Sortex Purity; Foreign Matter < 0.2%",
    colorAppearance: "Creamy beige-white uniform ram’s-head peas, fast hydration & soft cooking",
    brokenOrDefectLimit: "Broken/Split < 1.0%; Undersize < 2.0%; Weeviled 0%",
    standardPackaging: "25kg, 50kg New PP Woven Bags or Multi-Wall Kraft Paper Bags",
    container20ft: "24 MT per 20ft Dry FCL",
    container40ft: "27 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container, craft paper lined & fumigated",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Oct–Nov (Rabi Crop)",
    harvestWindow: "Feb–Apr",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    leanMonths: ["Dec", "Jan"],
    priceVolatilityNote:
      "MP Dollar Chana (42/44 and 44/46 counts) harvested in March–April commands top preference among hummus and canning manufacturers in GCC, Turkey, and Algeria.",
  },
  {
    sku: "SG-GRN-PNT-040",
    slug: "export-grade-peanuts-groundnuts-exporter-india",
    legacySlug: "peanuts",
    name: "Export Grade Peanuts & Groundnuts (Bold & Java)",
    categorySlug: "grains-pulses",
    hsCode: "12024210",
    primaryKeyword: "peanut exporter in india",
    monthlySearchVolume: 3800,
    seoTitle: "Peanut Exporter in India | Bold & Java Groundnuts",
    metaDescription:
      "Indian peanut & groundnut exporter: Bold (40/50, 50/60) and Java/TJ (50/60, 60/70) counts, aflatoxin-tested to max 4 ppb, 19-22 MT per 20ft FCL via Mundra. GST & IEC registered.",
    h1Headline: "Export Grade Peanuts & Groundnuts Exporter in India (Bold & Java)",
    originCluster: "Junagadh, Gondal & Rajkot (Saurashtra), Gujarat",
    varieties: [
      "Bold Groundnut Kernels (35/40, 40/50, 50/60 Counts/oz)",
      "Java / TJ Groundnut Kernels (45/55, 50/60, 60/70, 70/80 Counts/oz)",
      "Blanched Whole & Split Peanuts (Skinless)",
      "In-Shell Groundnuts (18/22 & 20/24 Counts)",
    ],
    certifications: [
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "EU/Codex Aflatoxin Lab Certified",
      "SGS Pre-Shipment Inspection",
    ],
    image: "/assets/products/peanuts-groundnuts.jpg",
    primaryGrade:
      "Hand-Picked Selected (HPS) & Double Sortex; Oil Content 48%–52% (Bold) / 45%–48% (Java)",
    moistureTolerance: "Max 7.0%–7.5% (Prevents mold and rancidity during ocean transit)",
    purityAdmixture: "> 99.5% Sortex Purity; Foreign Matter < 0.2%",
    colorAppearance: "Reddish-brown oblong kernels (Bold) or rosy-pink spheroid kernels (Java)",
    brokenOrDefectLimit: "Split/Broken < 2.0%; Imperfect/Shriveled < 2.0%",
    microbiologicalLimits:
      "Aflatoxin B1 < 2 ppb / Total < 4 ppb (EU Grade) or < 15 ppb (Codex/Asian Grade)",
    standardPackaging:
      "25kg Vacuum-Packed Aluminum/PA-PE Bags (2 x 12.5kg in Carton) or 50kg New Jute Bags",
    container20ft: "19–20 MT (Jute Bags) / 22 MT (Vacuum Packs) per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container with Super-Dry CaCl2 desiccant poles",
    gatewayPorts: ["Mundra Port, Gujarat", "Pipavav Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "20",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Jun–Jul (Kharif) & Jan–Feb (Summer)",
    harvestWindow: "Oct–Nov (Main Kharif) & Apr–May (Summer)",
    peakExportMonths: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    leanMonths: ["Aug", "Sep"],
    priceVolatilityNote:
      "Vacuum packaging in 25kg barrier bags eliminates oxidative rancidity and moisture uptake on long voyages to Europe, Russia, and Southeast Asia.",
  },
  {
    sku: "SG-GRN-DAL-041",
    slug: "split-pulses-dal-exporter-india",
    legacySlug: "dal-split-pulses",
    name: "Indian Split Pulses & Lentils (Toor, Moong, Urad, Masoor & Chana Dal)",
    categorySlug: "grains-pulses",
    hsCode: "07139010",
    primaryKeyword: "pulses exporter in india",
    monthlySearchVolume: 2700,
    seoTitle: "Pulses & Lentils Exporter in India | Sortex Toor & Moong Dal",
    metaDescription:
      "Sortex-cleaned Indian pulses & lentils exporter: Toor Dal, Chana Dal, Yellow Moong Dal, Urad Gota/Split & Red Masoor Lentils in 1kg–25kg packs, 24 MT per 20ft FCL.",
    h1Headline: "Pulses & Lentils Exporter in India: Sortex Split Dals & Whole Pulses",
    originCluster: "Latur, Akola & Jalgaon, Maharashtra / Indore, MP / Bikaner, Rajasthan",
    varieties: [
      "Toor Dal (Arhar / Pigeon Pea Split - Oily & Unpolished)",
      "Chana Dal (Split Bengal Gram)",
      "Moong Dal (Yellow Split & Green Whole Mung Bean)",
      "Urad Dal (Black Matpe Whole Gota, Split & Washed)",
      "Masoor Dal (Red Split & Malka Lentils)",
    ],
    image: "/assets/products/pulses-dal.jpg",
    primaryGrade: "99.95% Buhler Color-Sorted (Silky Polished or Unpolished Natural)",
    moistureTolerance: "Max 11.5%–12.0%",
    purityAdmixture: "Foreign Matter < 0.1%; Huskless Uniform Splits > 98%",
    colorAppearance:
      "Bright golden-yellow (Toor/Chana/Moong), Ivory-white (Urad), Coral-orange (Masoor)",
    brokenOrDefectLimit: "Broken/Khanda < 1.5%; Weeviled grains 0%",
    standardPackaging: "500g, 1kg, 2kg, 5kg Retail Pouches or 25kg / 50kg BOPP / PP Woven Bags",
    container20ft: "24 MT per 20ft Dry FCL",
    container40ft: "27 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container, phosphine fumigated & craft paper lined",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Jun–Jul (Kharif) & Oct–Nov (Rabi)",
    harvestWindow: "Oct–Jan (Kharif Dals) & Mar–Apr (Rabi Chana/Masoor)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Nov", "Dec"],
    leanMonths: ["Aug"],
    priceVolatilityNote:
      "Multi-dal mixed FCL containers (combining 5 to 10 pulse varieties in 1kg/5kg/25kg bags) are our specialty for ethnic distributors in USA, UK, Canada, Australia, and UAE.",
  },
  {
    sku: "SG-GRN-SOY-042",
    slug: "non-gmo-soyabean-exporter-india",
    legacySlug: "soyabean",
    name: "Non-GMO Soyabean Seeds & De-Oiled Meal (DOC)",
    categorySlug: "grains-pulses",
    hsCode: "12019000",
    primaryKeyword: "soyabean exporter in india",
    monthlySearchVolume: 2200,
    seoTitle: "Non-GMO Soyabean & Soybean Meal Exporter in India | Bulk",
    metaDescription:
      "Non-GMO Indian yellow soyabean seeds & High-Protein (46%–48%) Soybean De-Oiled Meal (DOC) exporter. IP-certified identity preserved shipments from Mundra & JNPT.",
    h1Headline: "Non-GMO Soyabean Seeds & Soybean Meal (DOC) Exporter in India",
    originCluster: "Indore & Ujjain, Madhya Pradesh / Latur & Nanded, Maharashtra",
    varieties: [
      "Identity-Preserved (IP) Non-GMO Food Grade Yellow Soyabean",
      "Normal FAQ Yellow Soyabean Seed",
      "Non-GMO Soybean De-Oiled Cake (DOC 46%–48% Protein)",
      "Hi-Pro Defatted Soya Flour & TVP Chunks",
    ],
    image: "/assets/products/soyabean.jpg",
    primaryGrade: "100% PCR-Tested Non-GMO (< 0.01% GMO); Protein 38%–40% (Seed) / 46%–48% (Meal)",
    moistureTolerance: "Max 11.0%–12.0%",
    purityAdmixture: "Sortex Food Grade: > 99.5% Purity | Meal: Sand/Silica < 2.0%, Fiber < 6.0%",
    colorAppearance: "Creamy yellow round seeds with light hilum (Tofu/Soymilk Grade)",
    brokenOrDefectLimit: "Splits < 2.0% in Sortex Food Grade; Damaged < 1.0%",
    standardPackaging: "25kg, 50kg New PP Woven Bags or 1 MT Jumbo FIBC Bags / Bulk Container",
    container20ft: "23–24 MT (Seed) / 21–22 MT (Meal) per 20ft Dry FCL",
    container40ft: "27 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container with moisture-absorbent poles",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai", "Kandla Port"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Jun–Jul (Monsoon Kharif)",
    harvestWindow: "Oct–Nov",
    peakExportMonths: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    leanMonths: ["Aug", "Sep"],
    priceVolatilityNote:
      "Identity-Preserved (IP) Non-GMO certification from Eurofins/SGS makes Indian soyabean the premier raw material for European, North American, and Japanese organic feed and tofu processors.",
  },
  {
    sku: "SG-GRN-MST-043",
    slug: "mustard-seeds-meal-exporter-india",
    legacySlug: "mustard",
    name: "Mustard Seeds (Black & Yellow) & Rapeseed Meal",
    categorySlug: "grains-pulses",
    hsCode: "12075090",
    primaryKeyword: "mustard seeds exporter in india",
    monthlySearchVolume: 1400,
    seoTitle: "Mustard Seeds & Rapeseed Meal Exporter in India | Sortex",
    metaDescription:
      "Bulk Indian black, brown & yellow mustard seeds (rai/sarson) and Rapeseed De-Oiled Extraction Meal (38% protein) exporter from Rajasthan & Gujarat.",
    h1Headline: "Mustard Seeds (Black & Yellow) & Rapeseed Meal Exporter in India",
    originCluster: "Alwar, Bharatpur & Sri Ganganagar, Rajasthan / Banaskantha, Gujarat",
    varieties: [
      "Black / Brown Mustard Seeds (Bold & Micro Rai - Oil 38%–42%)",
      "Yellow Mustard Seeds (99.5% Sortex)",
      "Mustard / Rapeseed De-Oiled Cake (DOC 37%–38% Protein)",
    ],
    image: "/assets/products/mustard-seeds.jpg",
    primaryGrade: "99.5% Sortex Cleaned; Oil Content 38%–42% (Black/Brown) / 34%–36% (Yellow)",
    moistureTolerance: "Max 8.0% (Seeds) / Max 10.0% (Rapeseed Meal)",
    purityAdmixture: "< 0.5% foreign matter; 0% argemone seeds",
    colorAppearance: "Uniform reddish-black or bright golden-yellow spherical seeds",
    brokenOrDefectLimit: "< 1.0% broken/damaged seeds",
    standardPackaging:
      "25kg, 50kg PP Woven / Multi-Wall Paper Bags or Bulk Container (Rapeseed Meal)",
    container20ft: "22–24 MT per 20ft Dry FCL",
    container40ft: "27 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container, phosphine fumigated",
    gatewayPorts: ["Mundra Port, Gujarat", "Kandla Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "23",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Oct–Nov (Rabi Oilseed Crop)",
    harvestWindow: "Feb–Apr",
    peakExportMonths: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    leanMonths: ["Jan"],
    priceVolatilityNote:
      "Rajasthan accounts for over 45% of India’s mustard output, offering competitive FOB Mundra rates immediately after the March harvest.",
  },
  {
    sku: "SG-GRN-SUG-044",
    slug: "icumsa-refined-sugar-exporter-india",
    legacySlug: "sugar",
    name: "ICUMSA 45, 100 & 150 Indian Cane Sugar",
    categorySlug: "grains-pulses",
    hsCode: "17019990",
    primaryKeyword: "sugar exporter in india",
    monthlySearchVolume: 4600,
    seoTitle: "Sugar Exporter in India | ICUMSA 45, S30 & M30 Cane Sugar",
    metaDescription:
      "Bulk Indian cane sugar exporter from Maharashtra. ICUMSA 45 Refined White Sugar, ICUMSA 100/150 (S30/M30) & Raw Sugar in 50kg PP bags, 27 MT per 20ft FCL.",
    h1Headline: "Indian Cane Sugar Exporter: ICUMSA 45, S30 & M30 Crystal Sugar",
    originCluster: "Kolhapur, Sangli, Pune & Solapur, Maharashtra",
    varieties: [
      "ICUMSA 45 Refined Sparkling White Cane Sugar",
      "ICUMSA 80–100 (M30 Medium Grain Crystal Sugar)",
      "ICUMSA 100–150 (S30 Small Grain Plantation White)",
      "VHP Raw Cane Sugar (ICUMSA 600–1200)",
    ],
    image: "/assets/products/refined-sugar.jpg",
    primaryGrade:
      "Polarization 99.80° Min (ICUMSA 45) / 99.70° Min (S30/M30); Ash by Electrical Conduct. < 0.04%",
    moistureTolerance: "Max 0.04%–0.06% (Free-flowing dry crystals)",
    purityAdmixture: "100% Water Soluble; SO2 < 15 mg/kg (ICUMSA 45) / < 50 mg/kg (S30)",
    colorAppearance: "Sparkling pure white cubical crystals, odor-free sweet taste",
    brokenOrDefectLimit: "0% caking or lumps; magnetic particle free",
    standardPackaging:
      "50kg New PP Woven Bags with Food-Grade PE Inner Liner (or 1kg, 5kg, 25kg Bags)",
    container20ft: "26–27 MT (540 Bags x 50kg) per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft Dry FCL",
    transitClimateControl: "Clean, dry, odor-free 20ft container lined with heavy kraft paper",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "27",
    eligibleQuantityUnitText: "Metric Tons (540 Bags x 50kg per 20ft Dry FCL)",
    sowingWindow: "12–18 Month Sugarcane Crop (Adsali, Pre-seasonal & Suru)",
    harvestWindow: "Oct–Apr (Sugar Mill Crushing Season)",
    peakExportMonths: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    leanMonths: ["Jul", "Aug"],
    priceVolatilityNote:
      "Headquartered directly in Maharashtra’s sugar belt, Sheshaan Global sources mill-direct consignments under valid DGFT export release orders.",
  },
  {
    sku: "SG-GRN-JAG-045",
    slug: "natural-jaggery-gur-exporter-india",
    legacySlug: "jaggery",
    name: "Chemical-Free Kolhapur Jaggery (Gur Blocks, Cubes & Powder)",
    categorySlug: "grains-pulses",
    hsCode: "17011310",
    primaryKeyword: "jaggery exporter in india",
    monthlySearchVolume: 1900,
    seoTitle: "Jaggery (Gur) Exporter in India | Kolhapur Blocks & Powder",
    metaDescription:
      "GI-origin Kolhapur jaggery (gur) exporter in India. Chemical-free golden blocks, 5g–15g cubes & free-flowing organic jaggery powder in retail & 25kg bulk packs.",
    h1Headline: "Indian Jaggery (Gur) Exporter: Chemical-Free Blocks, Cubes & Powder",
    originCluster: "Kolhapur & Sangli, Maharashtra / Muzaffarnagar, Uttar Pradesh",
    varieties: [
      "GI Kolhapur Golden Jaggery Blocks (250g, 500g, 1kg, 5kg)",
      "Bite-Sized Jaggery Cubes (Chakki / Bite Cubes)",
      "Free-Flowing Natural & Organic Jaggery Powder (Shakkar)",
      "Liquid Jaggery (Kakvi) & Spiced Ginger/Sesame Jaggery",
    ],
    image: "/assets/products/jaggery.jpg",
    primaryGrade:
      "Sucrose 70%–80%; Reducing Sugars 8%–12%; Total Minerals/Iron Rich; 0% Hydros (Sodium Hydrosulphite)",
    moistureTolerance: "Blocks: Max 5.0%–6.0% | Jaggery Powder: Max 1.5%–2.0% (Sun/Tray Dried)",
    purityAdmixture:
      "Clarified using natural organic okra (bhindi) mucilage; 0% bleaching chemicals",
    colorAppearance: "Natural golden-amber to rich caramel-brown, crystalline texture",
    brokenOrDefectLimit: "Water insoluble matter < 1.0%; Ash < 3.5%",
    standardPackaging:
      "500g, 1kg PET Jars / Stand-Up Pouches / Individual Shrink-Wrapped Buckets in 10kg/20kg Cartons",
    container20ft: "20–22 MT per 20ft Dry FCL",
    container40ft: "26–27 MT per 40ft HC Dry FCL",
    transitClimateControl:
      "Ambient dry container with moisture barrier (or +18°C Reefer in peak summer)",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "22",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Sugarcane cultivation",
    harvestWindow: "Oct–Apr",
    peakExportMonths: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    leanMonths: ["Jul", "Aug"],
    priceVolatilityNote:
      "Winter festival demand (Makar Sankranti / Pongal / Lohri) in US, UK, Canada, and UAE drives high Q4–Q1 container bookings.",
  },
  {
    sku: "SG-GRN-GUR-046",
    slug: "guar-gum-powder-splits-exporter-india",
    legacySlug: "guar-gum",
    name: "Guar Gum Powder (E412) & Refined Guar Splits",
    categorySlug: "grains-pulses",
    hsCode: "13023230",
    primaryKeyword: "guar gum exporter in india",
    monthlySearchVolume: 1600,
    seoTitle: "Guar Gum Powder Exporter in India | Food & Oilfield Grade",
    metaDescription:
      "Indian guar gum powder (E412) & refined guar splits exporter from Jodhpur, Rajasthan. Food grade (3500–5500 CPS, 200 Mesh) & Fast-Hydration Oilfield Fracking Grade.",
    h1Headline: "Guar Gum Powder & Splits Exporter in India: Food (E412) & Industrial Grades",
    originCluster: "Jodhpur, Bikaner & Sri Ganganagar, Rajasthan",
    varieties: [
      "Food Grade Guar Gum Powder E412 (200 Mesh, 3500–5500+ CPS)",
      "Fast-Hydration Oil & Gas Hydraulic Fracturing Guar Gum",
      "Refined Dehusked Guar Splits (90%–92% Galactomannan)",
      "High-Protein Guar Korma & Churi Meal (Cattle/Aqua Feed)",
    ],
    image: "/assets/products/grains-collection.jpg",
    primaryGrade:
      "200 Mesh / 300 Mesh Particle Size; Brookfield Viscosity 3,500 to 6,000+ CPS (1% sol. at 2 hrs); pH 5.5–7.0",
    moistureTolerance: "Max 10.0%–11.0%",
    purityAdmixture:
      "Galactomannan > 82% (Powder); Acid Insoluble Residue < 3.0%; Pentachlorophenol (PCP) Free",
    colorAppearance: "Free-flowing off-white to pale cream fine powder, odorless",
    brokenOrDefectLimit: "99% passing through 200 Mesh (75 microns)",
    microbiologicalLimits:
      "EU E412 & US FCC / FDA 21 CFR 184.1339 compliant; Salmonella & E. coli Absent",
    standardPackaging:
      "25kg Multi-Wall Paper Valve Bags with PE Liner (Palletized & Shrink-Wrapped) or 900kg Jumbo FIBC Bags",
    container20ft: "20 MT (800 Bags x 25kg on 20 Pallets) per 20ft Dry FCL",
    container40ft: "26–27 MT per 40ft Dry FCL",
    transitClimateControl: "Ambient dry container, moisture-proof pallet stretch wrap",
    gatewayPorts: ["Mundra Port, Gujarat", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "20",
    eligibleQuantityUnitText: "Metric Tons (20 Pallets per 20ft Dry FCL)",
    sowingWindow: "Jul–Aug (Monsoon Rainfed Crop)",
    harvestWindow: "Oct–Dec",
    peakExportMonths: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    leanMonths: [],
    priceVolatilityNote:
      "India produces over 80% of the world’s guar crop; Jodhpur processing plants run 12 months a year supplying global food hydrocolloid and oilfield buyers.",
  },
  {
    sku: "SG-GRN-MNR-047",
    slug: "organic-cow-dung-manure-exporter-india",
    legacySlug: "cow-dung",
    name: "Composted Organic Cow Dung Manure & Vermicompost",
    categorySlug: "grains-pulses",
    hsCode: "31010099",
    primaryKeyword: "cow dung manure exporter in india",
    monthlySearchVolume: 1100,
    seoTitle: "Organic Cow Dung Manure & Vermicompost Exporter in India",
    metaDescription:
      "Bulk Indian organic cow dung manure powder, sun-dried cakes & vermicompost exporter. Odor-free, weed-seed sterilized soil conditioner for GCC landscaping & farms.",
    h1Headline: "Organic Cow Dung Manure & Vermicompost Exporter in India: Bulk FCL",
    originCluster: "Pune & Nashik, Maharashtra / Anand, Gujarat",
    varieties: [
      "Sterilized Composted Cow Dung Manure Powder (2mm–4mm sieved)",
      "Earthworm Vermicompost (NPK & Humic Acid Enriched)",
      "Pelletized Organic Manure (4mm–6mm Granules)",
      "Sun-Dried Desi Cow Dung Cakes",
    ],
    image: "/assets/products/cow-dung-manure.jpg",
    primaryGrade:
      "Organic Carbon > 18%–22%; C:N Ratio < 20:1; pH 6.5–7.5; NPK (1.5%–2.0% N, 1.0% P, 1.5% K)",
    moistureTolerance: "20%–25% (Retains beneficial microbial flora without excess water weight)",
    purityAdmixture: "100% machine-sieved; 0% stones, glass, plastics, or viable weed seeds",
    colorAppearance: "Dark brown-to-black granular humus with earthy forest-soil smell (Odor-free)",
    brokenOrDefectLimit:
      "Thermophilic composted at 60°C+ to eliminate plant pathogens and nematodes",
    standardPackaging:
      "25kg, 40kg, 50kg UV-Stabilized PP Woven Bags with Inner PE Liner or 1 MT Jumbo Bags",
    container20ft: "22–24 MT per 20ft Dry FCL",
    container40ft: "27–28 MT per 40ft HC Dry FCL",
    transitClimateControl:
      "Ambient dry container, heat-treated & fumigated with Veterinary/Phytosanitary NOC",
    gatewayPorts: ["Nhava Sheva (JNPT), Mumbai", "Mundra Port, Gujarat"],
    eligibleQuantityValue: "24",
    eligibleQuantityUnitText: "Metric Tons (1 x 20ft Dry FCL)",
    sowingWindow: "Continuous Dairy & Gaushala Aggregation",
    harvestWindow: "Year-round 60-day aerobic & vermi-composting cycle",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["Jul"],
    priceVolatilityNote:
      "High demand from UAE, Kuwait, Qatar, Saudi Arabia, and Maldives for desert agriculture, date palm plantations, and municipal landscaping.",
  },

  // ============================================================================
  // CATEGORY 5: DRY FRUITS & NUTS (2 Commodities)
  // ============================================================================
  {
    sku: "SG-DRY-CSH-048",
    slug: "raw-cashew-nuts-exporter-india",
    legacySlug: "cashew",
    name: "Indian Cashew Kernels (W180, W240 & W320)",
    categorySlug: "dry-fruits-nuts",
    hsCode: "08013220",
    primaryKeyword: "cashew exporter in india",
    monthlySearchVolume: 3400,
    seoTitle: "Cashew Nut Exporter in India | W180 to W320 Kernels",
    metaDescription:
      "AFI & CEPCI certified Indian cashew kernel exporter (Mangalore, Kollam & Konkan). Whole White W180, W210, W240, W320 & Splits in 22.68kg (50 lb) Flexi vacuum cartons.",
    h1Headline: "Indian Cashew Kernel Exporter: Whole White W180-W320 & Splits",
    originCluster: "Vengurla (Konkan), Maharashtra / Mangalore, Karnataka / Kollam, Kerala",
    varieties: [
      "Whole White Kernels: W180 (King of Cashew), W210 (Jumbo), W240, W320, W450",
      "Scorched Wholes: SW240, SW320",
      "Cashew Splits & Butts: FS (Fancy Splits), FB (Fancy Butts)",
      "Cashew Pieces: LWP (Large White Pieces), SWP (Small White Pieces), BB (Baby Bits)",
    ],
    certifications: [
      "GST & IEC Registered (Guar Exports)",
      "AFI (Association of Food Industries USA) Grade",
      "ISO 22000 & HACCP",
      "GST Registered (India)",
      "SGS Inspection",
    ],
    image: "/assets/products/cashew-kernels.jpg",
    primaryGrade:
      "W180 (170–180 counts/lb), W240 (220–240 counts/lb), W320 (300–320 counts/lb) — AFI First Quality",
    moistureTolerance: "Max 3.5%–5.0% (Crisp snap, prevents rancidity)",
    purityAdmixture: "99.9% optical laser sorted & metal-detected; 0% shell fragments or testa",
    colorAppearance: "Uniform ivory-white to pale ash-white kidney-shaped whole kernels",
    brokenOrDefectLimit: "< 5% broken in Whole grades; Next Lower Size (NLSG) < 5%",
    microbiologicalLimits:
      "Free Fatty Acid (FFA) < 0.75%; Peroxide Value < 2.0 meq/kg; Aflatoxin < 4 ppb; Salmonella Absent",
    standardPackaging:
      "2 x 11.34kg (2 x 25 lbs = 22.68kg / 50 lbs net) CO2/N2 Flushed Flexi-Pouches in 5-Ply Master Carton or 2 x 10kg Tin Cans",
    container20ft: "15.87 MT (700 Cartons x 22.68kg) per 20ft Dry FCL",
    container40ft: "24.94 MT (1,100 Cartons x 22.68kg) per 40ft HC Dry FCL",
    transitClimateControl: "Ambient dry container with kraft liner & desiccant bags",
    gatewayPorts: ["Mangalore Port / Cochin Port", "Nhava Sheva (JNPT), Mumbai"],
    eligibleQuantityValue: "15.87",
    eligibleQuantityUnitText: "Metric Tons (700 Cartons x 22.68kg per 20ft FCL)",
    sowingWindow: "Perennial Coastal Orchard (Flowering Dec–Feb)",
    harvestWindow:
      "Mar–May (Domestic Raw Nut Harvest); Year-round automated shelling & Borma drying",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: [],
    priceVolatilityNote:
      "Konkan (Vengurla) and Mangalore cashews are renowned for naturally sweet, buttery flavor and superior ivory appearance compared to other origins.",
  },
  {
    sku: "SG-DRY-MKH-049",
    slug: "fox-nuts-makhana-exporter-india",
    legacySlug: "makhana-raw",
    name: "Mithila Phool Makhana (Raw & Roasted Fox Nuts)",
    categorySlug: "dry-fruits-nuts",
    hsCode: "08109090",
    primaryKeyword: "makhana exporter in india",
    monthlySearchVolume: 2700,
    seoTitle: "Makhana Exporter in India | GI Phool Fox Nuts | Sheshaan Global",
    metaDescription:
      "GI Mithila Phool Makhana (fox nuts / gorgon nuts) exporter in India. Handpicked 5+ Suta & 6+ Suta Jumbo raw & roasted flavoured makhana in bulk & private label.",
    h1Headline: "Raw & Roasted Makhana (Fox Nuts) Exporter in India: Bulk Packs",
    originCluster: "Darbhanga, Madhubani & Purnia (GI Mithila Region), Bihar",
    varieties: [
      "6+ Suta Rasgulla Jumbo Phool Makhana (18mm–22mm+)",
      "5+ Suta Handpicked Premium Raw Makhana (15mm–18mm)",
      "4–5 Suta Commercial Roasting Grade (12mm–15mm)",
      "Olive-Oil Roasted & Seasoned Makhana (Himalayan Pink Salt, Peri-Peri, Cream & Onion, Truffle)",
    ],
    certifications: [
      "GI Mithila Makhana Sourcing",
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "ISO 22000 & Gluten-Free / Non-GMO",
      "US FDA Prior Notice Ready",
    ],
    image: "/assets/products/fox-nuts-makhana.jpg",
    primaryGrade:
      "5+ Star / 5+ Suta & 6+ Suta Jumbo (16mm–22mm Diameter); Popped Bulk Density ~85–100 g/L",
    moistureTolerance: "Max 7.0%–8.0% (Ultra-crisp popped texture)",
    purityAdmixture:
      "< 0.5% black pericarp crust; 0% unpopped hard shells (Thurri) in Handpicked Grade",
    colorAppearance: "Snowy pearl-white round puffed lotus seeds",
    brokenOrDefectLimit: "< 2.0% flattened (Chapta) or broken flakes",
    standardPackaging:
      "8kg–10kg Moisture-Barrier Poly-Lined 5-Ply Cartons / 10kg PP Bags / 50g–250g Nitrogen-Flushed Retail Pouches",
    container20ft: "1.8–2.0 MT per 20ft Dry FCL",
    container40ft: "3.8–4.0 MT (400–450 Master Cartons) per 40ft HC Container",
    transitClimateControl:
      "Ambient dry container with high-barrier LDPE/foil inner liner & silica gel sachets",
    gatewayPorts: [
      "Nhava Sheva (JNPT), Mumbai",
      "Kolkata Port / Haldia",
      "Mumbai (BOM) & Delhi (DEL) Air Cargo",
    ],
    eligibleQuantityValue: "4.0",
    eligibleQuantityUnitText: "Metric Tons (1 x 40ft HC Container)",
    sowingWindow: "Dec–Jan (Aquatic Pond Cultivation)",
    harvestWindow: "Aug–Nov (Seed collection & traditional artisan popping)",
    peakExportMonths: ["Jan", "Feb", "Mar", "Apr", "Sep", "Oct", "Nov", "Dec"],
    leanMonths: ["Jun", "Jul"],
    priceVolatilityNote:
      "Bihar produces over 90% of the world’s Fox Nuts (Euryale ferox); low bulk density means 40ft High Cube containers maximize carton volume efficiency.",
  },
];

const CROP_YEAR = "2025-26";

/** Per-commodity export lanes; used by the GEO extract block so no two pages
 *  print the same fixed destination string. */
const CATEGORY_LANES: Record<CategorySlug, string> = {
  "fresh-vegetables": "Jebel Ali & Dammam (GCC), Port Klang, Singapore, Colombo & Dhaka",
  "fresh-fruits": "Jebel Ali, Dammam, Colombo, Port Klang, Rotterdam & Felixstowe",
  "spices-herbs": "Jebel Ali, Singapore, Rotterdam, Hamburg & New York",
  "grains-pulses": "Dammam, Jebel Ali, Karachi, Mombasa & Port Said",
  "dry-fruits-nuts": "Jebel Ali, Dubai, Mumbai re-export, Karachi & Mombasa",
};

/** Registration-safe certification phrase: only terms present on the seed's own
 *  certifications list (CDB on coconut lines, Spices Board on spice lines, IEC/GST otherwise). */
function certificationPhrase(seed: RawCommoditySeed): string {
  const list =
    seed.certifications ??
    [
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "Phytosanitary Certificate (NPPO India)",
      "Fumigation Certificate",
      "SGS / Geo-Chem / Bureau Veritas Inspection",
    ];
  const kept = list.filter((c) =>
    /IEC|GST|CDB|Coconut Development Board|Spices Board|ISO 22000|HACCP|SGS|Geo-Chem|Bureau Veritas|Non-GMO|NPOP|CEPCI|AFI|Phytosanitary|Fumigation/i.test(
      c,
    ),
  );
  return kept.length ? kept.join("; ") : "DGFT IEC & GST registered";
}

function destinationLanes(seed: RawCommoditySeed): string {
  return CATEGORY_LANES[seed.categorySlug];
}

function gatewayPortsShort(seed: RawCommoditySeed): string {
  return seed.gatewayPorts.map((p) => p.split(",")[0].trim()).slice(0, 2).join(" / ");
}

function buildExecutiveSummary(seed: RawCommoditySeed, categoryName: string): string {
  void categoryName;
  return `Sheshaan Global exports ${seed.name.toLowerCase()} (HS ${seed.hsCode}) sourced from ${seed.originCluster}. Lots are graded to ${seed.primaryGrade}; moisture ${seed.moistureTolerance}; ${seed.purityAdmixture}. Packed in ${seed.standardPackaging}; ${seed.container40ft}. Loaded via ${seed.gatewayPorts.join(" / ")}, FOB, CFR or CIF. Registrations: ${certificationPhrase(seed)}.`;
}

function buildGeoExtractBlock(seed: RawCommoditySeed): string {
  return `Sheshaan Global is a DGFT IEC and GST registered Indian agricultural exporter based in Pune, Maharashtra. ${seed.name} (HS ${seed.hsCode}, SKU ${seed.sku}) is sourced from ${seed.originCluster} and graded to ${seed.primaryGrade} — ${seed.colorAppearance.toLowerCase()}, ${seed.purityAdmixture}, defect limit ${seed.brokenOrDefectLimit}, moisture ${seed.moistureTolerance}. Packed in ${seed.standardPackaging}; ${seed.container40ft} or ${seed.container20ft}, transit ${seed.transitClimateControl}. Loaded via ${seed.gatewayPorts.join(" / ")} under FOB, CFR or CIF (L/C at sight, DP/CAD, or 30/70 TT). Documents per shipment: Phytosanitary Certificate, Certificate of Origin, Fumigation Certificate, and SGS, Geo-Chem or Bureau Veritas pre-shipment inspection. Current export lanes: ${destinationLanes(seed)}.`;
}

const CATEGORY_MAP = new Map<CategorySlug, ProductCategory>(
  CATEGORIES.map((cat) => [cat.slug, cat]),
);

function buildExactMatchTitle(seed: RawCommoditySeed): string {
  if (seed.slug === "fresh-onion-exporter-india") {
    return "Fresh Onion Exporter in India | Nashik Red Onions | Sheshaan Global";
  }
  const regionShort = seed.originCluster.split(",")[0].split("/")[0].trim();
  const varietyShort = seed.varieties[0]?.split("(")[0]?.trim() || regionShort;
  const modifier = varietyShort.length <= 22 ? varietyShort : regionShort;
  return `${seed.name} Exporter in India | ${modifier} | Sheshaan Global`;
}

function buildExactMatchH1(seed: RawCommoditySeed): string {
  const regionShort = seed.originCluster.split(",")[0].split("/")[0].trim();
  const varietyShort = seed.varieties[0]?.split("(")[0]?.trim() || regionShort;
  if (seed.slug === "fresh-onion-exporter-india") {
    return "Fresh Red Onion Exporter in India: Nashik Garwa & Pol Crops | Sheshaan Global";
  }
  return `${seed.name} Exporter in India | ${varietyShort}, ${regionShort} | Sheshaan Global`;
}

function buildRichMetaDescription(seed: RawCommoditySeed): string {
  const ports = gatewayPortsShort(seed);
  const packing = seed.standardPackaging.split(",")[0].split("(")[0].trim();
  return `${seed.name} exporter from India (HS ${seed.hsCode}) via ${ports}. ${seed.container40ft}; packed in ${packing}. FOB, CFR & CIF; IEC & GST registered. Quote: on working days, within 24 hours.`;
}

export const PRODUCTS_CATALOG: ExportCommodity[] = RAW_COMMODITIES.map((seed) => {
  const category = CATEGORY_MAP.get(seed.categorySlug)!;
  return {
    sku: seed.sku,
    slug: seed.slug,
    legacySlug: seed.legacySlug,
    name: seed.name,
    categorySlug: seed.categorySlug,
    categoryName: category.name,
    hsCode: seed.hsCode,
    primaryKeyword: seed.primaryKeyword,
    monthlySearchVolume: seed.monthlySearchVolume,
    seoTitle: buildExactMatchTitle(seed),
    metaDescription: buildRichMetaDescription(seed),
    h1Headline: buildExactMatchH1(seed),
    originCluster: seed.originCluster,
    varieties: seed.varieties,
    certifications: seed.certifications ?? [
      "DGFT IEC (Importer-Exporter Code)",
      "GST Registered (India)",
      "Phytosanitary Certificate (NPPO India)",
      "Fumigation Certificate",
      "SGS / Geo-Chem / Bureau Veritas Inspection",
    ],
    image: seed.image,
    specs: {
      primaryGrade: seed.primaryGrade,
      moistureTolerance: seed.moistureTolerance,
      purityAdmixture: seed.purityAdmixture,
      cropYear: `${CROP_YEAR} current crop (confirm crop year at order)`,
      colorAppearance: seed.colorAppearance,
      brokenOrDefectLimit: seed.brokenOrDefectLimit,
      microbiologicalLimits:
        seed.microbiologicalLimits ??
        "Complies with EU-MRL, GCC MOCCAE, US FDA & Codex Alimentarius limits",
    },
    logistics: {
      standardPackaging: seed.standardPackaging,
      container20ft: seed.container20ft,
      container40ft: seed.container40ft,
      transitClimateControl: seed.transitClimateControl,
      gatewayPorts: seed.gatewayPorts,
      incoterms: ["FOB (Free On Board)", "CIF (Cost, Insurance & Freight)", "CFR (Cost & Freight)"],
      eligibleQuantityValue: seed.eligibleQuantityValue,
      eligibleQuantityUnitText: seed.eligibleQuantityUnitText,
    },
    harvestCalendar: {
      sowingWindow: seed.sowingWindow,
      harvestWindow: seed.harvestWindow,
      peakExportMonths: seed.peakExportMonths,
      leanMonths: seed.leanMonths,
      priceVolatilityNote: seed.priceVolatilityNote,
    },
    executiveSummary: buildExecutiveSummary(seed, category.name),
    geoExtractBlock: buildGeoExtractBlock(seed),
  };
});

export const CATEGORY_SLUG_ALIASES: Record<string, CategorySlug> = {
  spices: "spices-herbs",
  "spices-masalas": "spices-herbs",
  "dry-fruits": "dry-fruits-nuts",
  "pulses-lentils": "grains-pulses",
};

const SLUG_ALIAS_MAP: Record<string, string> = {
  "fresh-onions": "fresh-onion-exporter-india",
  onions: "fresh-onion-exporter-india",
  "red-onion": "fresh-onion-exporter-india",
  "green-chillies": "green-chilli-exporter-india",
  "basmati-rice": "basmati-rice-exporter-india",
  "1121-basmati-rice-exporter-india": "basmati-rice-exporter-india",
  "premium-rice": "basmati-rice-exporter-india",
  rice: "basmati-rice-exporter-india",
  "coconut-brown-husked": "mature-coconut-exporter-india",
  "semi-husked-coconut-exporter-india": "mature-coconut-exporter-india",
  "mature-coconut": "mature-coconut-exporter-india",
  coconut: "mature-coconut-exporter-india",
  cumin: "cumin-seeds-jeera-exporter-india",
  "cumin-seeds": "cumin-seeds-jeera-exporter-india",
  "cumin-seeds-exporter-india": "cumin-seeds-jeera-exporter-india",
  turmeric: "turmeric-finger-powder-exporter-india",
  "turmeric-finger-exporter-india": "turmeric-finger-powder-exporter-india",
  "dried-red-chillies": "dried-red-chilli-exporter-india",
  sugar: "icumsa-refined-sugar-exporter-india",
  "refined-sugar-exporter-india": "icumsa-refined-sugar-exporter-india",
  peanuts: "export-grade-peanuts-groundnuts-exporter-india",
  "peanuts-groundnut-exporter-india": "export-grade-peanuts-groundnuts-exporter-india",
  "makhana-raw": "fox-nuts-makhana-exporter-india",
  "makhana-processed": "fox-nuts-makhana-exporter-india",
  "phool-makhana-exporter-india": "fox-nuts-makhana-exporter-india",
  "dal-split-pulses": "split-pulses-dal-exporter-india",
  "toor-dal-exporter-india": "split-pulses-dal-exporter-india",
  "pulses-lentils": "split-pulses-dal-exporter-india",
  "grains-pulses": "basmati-rice-exporter-india",
  cashew: "raw-cashew-nuts-exporter-india",
  "cashew-kernels-exporter-india": "raw-cashew-nuts-exporter-india",
  "dry-fruits-nuts": "raw-cashew-nuts-exporter-india",
  "dry-fruits": "raw-cashew-nuts-exporter-india",
  pomegranate: "fresh-pomegranate-exporter-india",
  "pomegranate-exporter-india": "fresh-pomegranate-exporter-india",
  "dehydrated-onion-garlic": "dehydrated-onion-garlic-exporter-india",
  "dehydrated-onion-exporter-india": "dehydrated-onion-garlic-exporter-india",
  potatoes: "potato-exporter-india",
  "fresh-potato-exporter-india": "potato-exporter-india",
  "okra-drumsticks": "fresh-okra-lady-finger-exporter-india",
  "fresh-okra-exporter-india": "fresh-okra-lady-finger-exporter-india",
  "g9-banana": "cavendish-banana-exporter-india",
  "g9-cavendish-banana-exporter-india": "cavendish-banana-exporter-india",
  grapes: "nashik-table-grapes-exporter-india",
  "fresh-table-grapes-exporter-india": "nashik-table-grapes-exporter-india",
  tomatoes: "fresh-tomato-exporter-india",
  mango: "alphonso-mango-exporter-india",
  "alphonso-kesar-mango-exporter-india": "alphonso-mango-exporter-india",
  "fresh-fruits": "alphonso-mango-exporter-india",
  "fresh-vegetables": "fresh-onion-exporter-india",
  "other-vegetables": "mixed-fresh-vegetables-exporter-india",
  "mixed-vegetables-exporter-india": "mixed-fresh-vegetables-exporter-india",
  coriander: "coriander-seeds-dhania-exporter-india",
  "coriander-seeds-exporter-india": "coriander-seeds-dhania-exporter-india",
  "spices-masalas": "cumin-seeds-jeera-exporter-india",
  "spices-herbs": "cumin-seeds-jeera-exporter-india",
  spices: "cumin-seeds-jeera-exporter-india",
  soyabean: "non-gmo-soyabean-exporter-india",
  lemon: "fresh-lemon-lime-exporter-india",
  oranges: "nagpur-orange-mandarin-exporter-india",
  "nagpur-mandarin-orange-exporter-india": "nagpur-orange-mandarin-exporter-india",
  chickpeas: "kabuli-chickpeas-exporter-india",
  wheat: "milling-wheat-exporter-india",
  fenugreek: "fenugreek-seeds-methi-exporter-india",
  "fenugreek-seeds-exporter-india": "fenugreek-seeds-methi-exporter-india",
  cardamom: "green-cardamom-exporter-india",
  "maize-corn": "yellow-maize-corn-exporter-india",
  ginger: "fresh-dried-ginger-exporter-india",
  "fresh-ginger-exporter-india": "fresh-dried-ginger-exporter-india",
  garlic: "fresh-garlic-exporter-india",
  "black-pepper": "black-pepper-exporter-india",
  tea: "indian-tea-exporter-india",
  coffee: "indian-coffee-beans-exporter-india",
  tamarind: "tamarind-exporter-india",
  mustard: "mustard-seeds-meal-exporter-india",
  "guar-gum": "guar-gum-powder-splits-exporter-india",
  "white-onion": "white-onion-exporter-india",
  "white-onions": "white-onion-exporter-india",
  "fresh-white-onion": "white-onion-exporter-india",
  "cluster-beans": "cluster-beans-guar-exporter-india",
  "green-peppercorn": "green-peppercorn-exporter-india",
  "curry-leaves": "curry-leaves-exporter-india",
  jaggery: "natural-jaggery-gur-exporter-india",
  "cow-dung": "organic-cow-dung-manure-exporter-india",
};

export function getCategoryBySlug(categorySlug: string): ProductCategory | undefined {
  const mapped = CATEGORY_SLUG_ALIASES[categorySlug] ?? categorySlug;
  return CATEGORIES.find((cat) => cat.slug === categorySlug || cat.slug === mapped);
}

export function getProductsByCategory(categorySlug: string): ExportCommodity[] {
  const mapped = CATEGORY_SLUG_ALIASES[categorySlug] ?? categorySlug;
  return PRODUCTS_CATALOG.filter(
    (product) => product.categorySlug === categorySlug || product.categorySlug === mapped,
  );
}

export function getProductByCategoryAndSlug(
  categorySlug: string,
  slug: string,
): ExportCommodity | undefined {
  const mappedCategory = CATEGORY_SLUG_ALIASES[categorySlug] ?? categorySlug;
  const mappedSlug = SLUG_ALIAS_MAP[slug] ?? slug;
  return (
    PRODUCTS_CATALOG.find(
      (product) =>
        (product.categorySlug === categorySlug || product.categorySlug === mappedCategory) &&
        (product.slug === slug || product.slug === mappedSlug || product.legacySlug === slug),
    ) ?? getProductBySlugOrLegacy(slug)
  );
}

export function getProductBySlugOrLegacy(slug: string): ExportCommodity | undefined {
  const mappedSlug = SLUG_ALIAS_MAP[slug] ?? slug;
  return PRODUCTS_CATALOG.find(
    (product) =>
      product.slug === slug || product.slug === mappedSlug || product.legacySlug === slug,
  );
}
