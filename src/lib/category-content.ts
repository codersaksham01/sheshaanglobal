import type { PortfolioFilter } from "./portfolio";

export interface CategoryPackagingRow {
  type: string;
  capacity: string;
  applicableProducts: string;
}

export interface CategorySpecParam {
  parameter: string;
  notes: string;
}

export interface CategoryTrustItem {
  title: string;
  detail: string;
}

export interface CategoryFAQItem {
  q: string;
  a: string;
}

export interface CategoryConfig {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  heroDescription: string;
  heroImage: string;
  overviewParagraphs: string[];
  trustStrip: [CategoryTrustItem, CategoryTrustItem, CategoryTrustItem, CategoryTrustItem];
  specMatrix: CategorySpecParam[];
  sourcingSummary: string;
  packagingSummary: string;
  packagingRows: CategoryPackagingRow[];
  qualitySummary: string;
  qualityPoints: string[];
  faqs: CategoryFAQItem[];
  relatedFilters: PortfolioFilter[];
  ctaHeading: string;
  ctaDescription: string;
}

export const COMMERCIAL_SUPPLY_INFO: readonly [string, string][] = [
  [
    "Minimum order quantity (MOQ)",
    "Confirmed per commodity, grade and packing format; standard bulk shipments are typically quoted in Full Container Loads (20ft or 40ft FCL).",
  ],
  [
    "Trial orders",
    "Trial or consolidated consignments may be discussed for select commodities depending on product compatibility, packing and commercial feasibility.",
  ],
  [
    "Bulk supply arrangements",
    "Recurring or multi-container supply schedules can be planned around harvest windows and confirmed buyer forecasts.",
  ],
  [
    "Product availability",
    "Subject to seasonal harvest cycles, crop conditions and lot confirmation at the time of quotation.",
  ],
  [
    "Quotation validity",
    "Stated in each written commercial offer, reflecting current market and crop conditions.",
  ],
  [
    "Sample arrangements",
    "Pre-shipment or evaluation samples are available for many catalogue items; courier freight is covered by the buyer under our sample policy.",
  ],
  [
    "Packaging customization",
    "Private-label artwork, custom bag weights and destination-compliant labelling are reviewed against order volume and commercial feasibility.",
  ],
  [
    "Applicable Incoterms",
    "EXW, FOB, CFR and CIF can be quoted where commercially applicable for the commodity and destination route.",
  ],
  [
    "Payment terms",
    "Irrevocable Letter of Credit (L/C at sight) or Telegraphic Transfer (T/T) options are reviewed and confirmed per transaction.",
  ],
  [
    "Inspection arrangements",
    "Third-party pre-shipment inspection and independent laboratory testing (e.g., SGS, Bureau Veritas, Geo-Chem) can be arranged when specified.",
  ],
  [
    "Estimated shipment planning",
    "Dispatch windows are confirmed in writing after order confirmation, packing readiness and vessel schedule alignment.",
  ],
];

export const EXPORT_DOCUMENTATION_LIST: readonly [string, string][] = [
  [
    "Commercial Invoice",
    "Details the seller, buyer, commodity description, quantity, unit price and agreed trade terms.",
  ],
  [
    "Packing List",
    "Specifies package count, net weight, gross weight and container loading breakdown.",
  ],
  [
    "Certificate of Origin",
    "Establishes Indian origin for customs tariff and import clearance requirements.",
  ],
  [
    "Bill of Lading / Air Waybill",
    "Carrier transport document evidencing receipt of cargo and terms of carriage.",
  ],
  [
    "Phytosanitary Certificate",
    "Plant-health certificate arranged where required by the importing country's quarantine authority.",
  ],
  [
    "Certificate of Analysis (COA)",
    "Laboratory report documenting agreed moisture, purity, residue or microbiological parameters.",
  ],
  [
    "Fumigation Certificate",
    "Records container or cargo treatment where required by destination plant-health rules.",
  ],
  [
    "Third-Party Inspection Report",
    "Independent verification report covering quantity, grade, packing and container loading.",
  ],
];

export const CATEGORY_CONFIGS: Record<PortfolioFilter, CategoryConfig> = {
  pulses: {
    slug: "pulses-legumes",
    seoTitle: "Pulses & Legumes Exporter from India | Sheshaan Global",
    metaDescription:
      "Explore Indian-origin chickpeas, lentils, beans and pulses for international bulk procurement. Request buyer-specific specifications, packaging and export quotations.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Pulses & Legumes",
    subtitle: "Bulk Supply for International Markets",
    heroDescription:
      "Explore our portfolio of Indian-origin pulses and legumes, including chickpeas, lentils and beans, available for bulk procurement with buyer-specific grades, packaging and quality requirements.",
    heroImage: "products/pulses-legumes.webp",
    overviewParagraphs: [
      "Sheshaan Global supplies a diverse range of Indian-origin pulses and legumes—including Kabuli and Desi chickpeas, pigeon peas (Toor Dal), green mung beans, black matpe (Urad Dal), red lentils, kidney beans, cowpeas and split dals—to international food manufacturers, wholesale distributors, commodity traders and retail packers.",
      "Procurement is coordinated across key Indian pulse-producing regions such as Madhya Pradesh, Maharashtra and Rajasthan. Depending on buyer end use, we source machine-cleaned, Sortex-cleaned, polished or unpolished lots in whole or split form, packaged in bulk 25 kg or 50 kg PP woven bags, multi-wall kraft bags or buyer-specified retail packs. Moisture, purity, sizing and foreign-matter tolerances are agreed in writing prior to order confirmation, with commercial and export documentation coordinated for international container supply.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Coordinated across Madhya Pradesh, Maharashtra & Rajasthan pulse belts.",
      },
      {
        title: "Bulk Supply",
        detail: "20ft and 40ft container loads for processors, importers & wholesalers.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Whole and split grades aligned to moisture, purity & count targets.",
      },
      {
        title: "Export Documentation",
        detail: "Invoice, packing list, COO, phytosanitary & COA arranged per order.",
      },
    ],
    specMatrix: [
      {
        parameter: "Grain size or count",
        notes:
          "Calibrated sieve sizing or count per ounce (e.g., Kabuli chickpea counts) agreed per grade.",
      },
      {
        parameter: "Moisture",
        notes: "Verified against buyer contract tolerance and destination storage conditions.",
      },
      {
        parameter: "Purity",
        notes: "Machine-cleaned or Sortex-cleaned purity target confirmed prior to procurement.",
      },
      {
        parameter: "Foreign matter",
        notes: "Maximum extraneous and inorganic matter limit specified in the commercial offer.",
      },
      {
        parameter: "Damaged grains",
        notes: "Tolerances for broken, shrivelled, discoloured or insect-damaged kernels.",
      },
      {
        parameter: "Whole or split form",
        notes: "Supplied as whole seed, split dehusked (dal), silky polished or unpolished.",
      },
      {
        parameter: "Colour",
        notes: "Natural varietal colour uniformity assessed against approved reference samples.",
      },
      {
        parameter: "Crop year",
        notes: "Current or specified crop season confirmed with supplier lot availability.",
      },
    ],
    sourcingSummary:
      "Indian pulses are sourced across major producing belts in Madhya Pradesh (Indore, Bhopal), Maharashtra (Latur, Akola, Jalgaon) and Rajasthan (Bikaner), coordinating with regional millers and Sortex processors rather than owning farms or mills directly.",
    packagingSummary:
      "Pulses and legumes are packed to protect against moisture ingress and transit abrasion. Custom weights and private-label packs depend on commodity form and order volume.",
    packagingRows: [
      {
        type: "New PP Woven Bags",
        capacity: "25 kg / 50 kg",
        applicableProducts: "Kabuli chickpeas, Desi chana, whole & split dals",
      },
      {
        type: "Multi-Wall Kraft Paper Bags",
        capacity: "25 kg",
        applicableProducts: "Sortex-cleaned chickpeas, lentils & food-manufacturing lots",
      },
      {
        type: "BOPP / Non-Woven Retail Sacks",
        capacity: "5 kg / 10 kg / 20 kg",
        applicableProducts: "Wholesale & retail-ready split pulses",
      },
      {
        type: "Retail Pouches (Private Label)",
        capacity: "500 g / 1 kg / 2 kg",
        applicableProducts: "Toor dal, moong dal, urad dal, chana dal (subject to MOQ)",
      },
    ],
    qualitySummary:
      "Quality verification for pulses focuses on lot uniformity, cleaning efficiency, moisture control and absence of infestation before container stuffing.",
    qualityPoints: [
      "Confirm whole/split form, sieve size or count, and polishing preference before quoting",
      "Coordinate Sortex cleaning and moisture checks against agreed contract tolerances",
      "Arrange third-party pre-shipment inspection (e.g., SGS / Bureau Veritas) when specified",
      "Verify bag stitching, net weight, markings and container cleanliness prior to dispatch",
    ],
    faqs: [
      {
        q: "Which pulses and legumes do you export?",
        a: "We supply Kabuli chickpeas, Desi chana, green moong, yellow moong dal, chana dal, urad dal (whole and split), pigeon peas, rajma (dark and chitra), horse gram, cowpeas and field peas.",
      },
      {
        q: "What chickpea grades can you supply?",
        a: "Kabuli chickpeas can be sourced in standard export counts such as 42/44, 44/46 and 58/60 per ounce, alongside Brown Desi chickpeas, subject to crop availability.",
      },
      {
        q: "Can buyers specify moisture and purity requirements?",
        a: "Yes. Buyers should share target moisture, purity, foreign-matter and damaged-grain limits in their inquiry so we can confirm feasibility before quoting.",
      },
      {
        q: "Do you supply whole and split pulses?",
        a: "Yes. Our catalogue covers both whole pulses and split/dehusked dals, in unpolished or silky-polished finishes depending on the commodity.",
      },
      {
        q: "What bulk packaging options are available?",
        a: "Standard export formats include 25 kg and 50 kg PP woven bags and multi-wall kraft paper bags. Retail pouches and private labelling can be discussed for qualifying volumes.",
      },
      {
        q: "Can you arrange third-party quality inspection?",
        a: "Yes. Independent pre-shipment inspection and laboratory testing for moisture, purity or pesticide residues can be coordinated upon buyer request.",
      },
      {
        q: "What is your minimum order quantity?",
        a: "Standard bulk orders are typically 1 x 20ft FCL (approximately 24 MT for most pulses). Mixed-pulse container consolidation may be discussed depending on compatibility.",
      },
      {
        q: "Can you offer FOB or CIF quotations?",
        a: "Yes. We quote FOB (Mundra / Nhava Sheva JNPT), CFR and CIF destination port terms where commercially applicable.",
      },
      {
        q: "How can buyers request samples?",
        a: "Evaluation samples can be requested through our inquiry form. Sample availability depends on the commodity and destination rules, with courier freight borne by the buyer.",
      },
      {
        q: "Which documents are available with shipments?",
        a: "Commercial invoice, packing list, Certificate of Origin, Bill of Lading, and—where required—Phytosanitary Certificate, Fumigation Certificate and Certificate of Analysis.",
      },
    ],
    relatedFilters: ["rice", "grains", "oilseeds", "spices"],
    ctaHeading: "Looking to Source Pulses & Legumes in Bulk?",
    ctaDescription:
      "Share your required pulse variety, grade or count, moisture tolerance, packaging format and destination port. Our export team will review availability and prepare a tailored commercial offer.",
  },

  rice: {
    slug: "rice",
    seoTitle: "Indian Rice Exporter (Basmati & Non-Basmati) | Sheshaan Global",
    metaDescription:
      "Source Indian Basmati and Non-Basmati rice—raw, steam, parboiled and sella—for international bulk procurement with buyer-specific grain length, broken % and packing.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Rice",
    subtitle: "Basmati & Non-Basmati Bulk Supply",
    heroDescription:
      "Explore our Indian rice export portfolio, covering aged 1121 and 1509 Basmati alongside Non-Basmati varieties in raw, steam, parboiled and golden sella forms.",
    heroImage: "products/rice.webp",
    overviewParagraphs: [
      "Sheshaan Global coordinates bulk exports of Indian Basmati and Non-Basmati rice for international importers, wholesale distributors, foodservice groups and private-label brands. Our portfolio includes long-grain aromatic varieties such as 1121, 1509 and Pusa Basmati alongside high-demand Non-Basmati lines including IR64, Sona Masoori, PR11 and Swarna.",
      "Sourced through milling partners across the Indo-Gangetic belt (Punjab, Haryana, Uttar Pradesh) and southern rice clusters (Andhra Pradesh, Telangana, Chhattisgarh), lots are available in raw, steam, creamy sella and golden sella finishes. Grain length, broken percentage, moisture, Sortex purity and packaging—from 5 kg BOPP retail sacks to 50 kg PP woven bags—are aligned to destination regulations and buyer specifications prior to order confirmation.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Milled across Punjab, Haryana, UP & southern Indian rice belts.",
      },
      {
        title: "Bulk Supply",
        detail: "20ft and 40ft containerised rice supply for global distributors.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Aligned on grain length, broken %, moisture & milling finish.",
      },
      {
        title: "Export Documentation",
        detail: "Complete commercial, origin, phytosanitary & optional DNA purity certs.",
      },
    ],
    specMatrix: [
      {
        parameter: "Variety",
        notes: "1121, 1509, Pusa, Sona Masoori, IR64, PR11 or buyer-specified cultivar.",
      },
      {
        parameter: "Grain length",
        notes: "Average pre-cooked kernel length (mm) verified against variety grade.",
      },
      {
        parameter: "Broken percentage",
        notes: "Maximum broken-kernel percentage (e.g., 1%, 2%, 5%, 25%) per contract.",
      },
      {
        parameter: "Moisture",
        notes: "Controlled moisture ceiling to preserve shelf stability during ocean transit.",
      },
      {
        parameter: "Processing method",
        notes: "Raw, steam, creamy parboiled (sella), golden sella, silky or Sortex polished.",
      },
      {
        parameter: "Foreign matter",
        notes: "Chalky, damaged, discoloured and extraneous matter limits agreed in writing.",
      },
      {
        parameter: "Crop year",
        notes: "Aged (12–24 months) or current-crop milling confirmed prior to quotation.",
      },
    ],
    sourcingSummary:
      "Basmati varieties are coordinated from Punjab, Haryana and Uttar Pradesh, while Non-Basmati parboiled and raw varieties are sourced from Andhra Pradesh, Telangana, Chhattisgarh and West Bengal through vetted milling partners.",
    packagingSummary:
      "Rice packaging ranges from bulk export sacks to private-label retail bags with moisture-barrier options.",
    packagingRows: [
      {
        type: "PP Woven Bags",
        capacity: "25 kg / 50 kg",
        applicableProducts: "Non-Basmati IR64, PR11, Swarna & bulk Basmati",
      },
      {
        type: "Non-Woven & BOPP Laminated Bags",
        capacity: "5 kg / 10 kg / 20 kg / 25 kg",
        applicableProducts: "1121 & 1509 Basmati, Sona Masoori retail/HORECA",
      },
      {
        type: "Jute & Cotton Zip-Lock Bags",
        capacity: "5 kg / 10 kg / 20 kg",
        applicableProducts: "Premium aged Basmati & private-label brands",
      },
      {
        type: "Vacuum Retail Packs",
        capacity: "1 kg / 2 kg",
        applicableProducts: "Specialty Basmati retail lines (subject to MOQ)",
      },
    ],
    qualitySummary:
      "Rice shipments are checked for milling uniformity, Sortex colour sorting, moisture stability and varietal compliance.",
    qualityPoints: [
      "Confirm variety, processing type (raw/steam/sella) and aging requirement before quoting",
      "Verify average grain length, broken percentage and chalkiness on pre-shipment samples",
      "Coordinate third-party inspection and Basmati DNA purity testing where required",
      "Inspect bag print accuracy, net weights and container moisture protection prior to loading",
    ],
    faqs: [
      {
        q: "Which Indian rice varieties do you supply?",
        a: "We supply 1121, 1509 and Pusa Basmati alongside Non-Basmati varieties such as IR64, Sona Masoori, PR11 and Swarna, subject to current export policy and availability.",
      },
      {
        q: "What processing forms are available?",
        a: "Depending on the variety, we can coordinate raw, steam, creamy parboiled (sella) and golden sella rice.",
      },
      {
        q: "Can buyers specify broken percentage and grain length?",
        a: "Yes. Broken-kernel limits, average grain length and moisture tolerances are confirmed in the product specification prior to order confirmation.",
      },
      {
        q: "Do you offer private-label rice bags?",
        a: "Yes. Non-woven, BOPP laminated, jute and cotton zip-lock bags can be produced with buyer-supplied artwork subject to minimum order quantities.",
      },
      {
        q: "Are Indian rice exports subject to government regulations?",
        a: "Yes. Certain rice categories are subject to DGFT export policies, which we verify before issuing any commercial offer.",
      },
      {
        q: "Can you arrange Basmati varietal purity or residue testing?",
        a: "Independent laboratory testing (including DNA purity and MRL screening) can be arranged via accredited agencies when specified.",
      },
    ],
    relatedFilters: ["pulses", "grains", "spices", "oilseeds"],
    ctaHeading: "Looking for an Indian Rice Supplier?",
    ctaDescription:
      "Send your target variety, processing finish (raw, steam or sella), broken percentage, pack size and destination port for a formal export quotation.",
  },

  spices: {
    slug: "whole-ground-spices",
    seoTitle: "Whole & Ground Indian Spices Exporter | Sheshaan Global",
    metaDescription:
      "Bulk Indian whole and ground spices—turmeric, cumin, coriander, black pepper, cardamom and dried chillies—sourced from origin clusters for global food buyers.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Whole & Ground Spices",
    subtitle: "Origin-Sourced Spices & Culinary Botanicals",
    heroDescription:
      "Explore Indian whole, crushed and ground spices—including cumin, turmeric, coriander, black pepper, green cardamom and red chillies—sourced around your purity, oil and residue requirements.",
    heroImage: "products/spices.webp",
    overviewParagraphs: [
      "Sheshaan Global exports a comprehensive portfolio of Indian whole spices, ground powders, herbs and culinary seeds to food processors, spice packers, seasoning manufacturers and wholesale importers. Core lines include Unjha cumin, Sangli and Erode turmeric, Guntur and Byadgi chillies, Malabar black pepper, Idukki green cardamom, Kota coriander and fenugreek.",
      "Procurement is aligned with origin harvest cycles across Gujarat, Rajasthan, Maharashtra, Andhra Pradesh, Tamil Nadu and Kerala. Depending on destination regulations (such as EU-MRL, US FDA or ASTA cleanliness standards), we coordinate machine-cleaned, Sortex-cleaned or ETO-free steam-sterilized lots in 25 kg bulk sacks, kraft paper bags or private-label retail packs, backed by third-party laboratory testing where required.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Origin-aligned across Unjha, Sangli, Guntur, Kota & Idukki.",
      },
      {
        title: "Bulk Supply",
        detail: "Whole, crushed and milled spices for industrial & wholesale buyers.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Configured for purity, volatile oil, curcumin, colour & MRLs.",
      },
      {
        title: "Export Documentation",
        detail: "Phytosanitary, COA, ASTA/MRL lab reports & origin certificates.",
      },
    ],
    specMatrix: [
      {
        parameter: "Product form",
        notes: "Whole, split/cracked, crushed, or ground powder (mesh size confirmed).",
      },
      {
        parameter: "Grade",
        notes: "Origin/machine-clean grade (e.g., 99.0% Singapore, 99.5%–99.8% Europe Sortex).",
      },
      {
        parameter: "Moisture",
        notes: "Controlled moisture limit to prevent caking and microbial growth.",
      },
      {
        parameter: "Purity",
        notes: "Admixture, stalk/stem and foreign-seed tolerances agreed per grade.",
      },
      {
        parameter: "Active compounds",
        notes:
          "Curcumin (turmeric), piperine (pepper), volatile oil or ASTA colour where applicable.",
      },
      {
        parameter: "Pesticide residue considerations",
        notes: "Destination MRL compliance (EU, UK, US, GCC) reviewed before sourcing.",
      },
      {
        parameter: "Foreign matter",
        notes: "Extraneous matter limits verified via machine/Sortex cleaning.",
      },
      {
        parameter: "Testing requirements",
        notes: "Aflatoxin, Sudan dye, microbiology or steam-sterilization specs as required.",
      },
    ],
    sourcingSummary:
      "Spice lots are coordinated from India's primary spice markets—Unjha (cumin), Kota & Gondal (coriander), Sangli & Erode (turmeric), Guntur & Byadgi (chillies) and Idukki/Wayanad (cardamom & black pepper).",
    packagingSummary:
      "Spices require barrier packaging to retain volatile oils and colour. Options span bulk sacks, kraft bags and nitrogen-flushed foil cartons.",
    packagingRows: [
      {
        type: "PP Woven / Jute Bags",
        capacity: "25 kg / 40 kg / 50 kg",
        applicableProducts: "Whole cumin, coriander, turmeric fingers, fenugreek",
      },
      {
        type: "Multi-Wall Poly-Lined Kraft Bags",
        capacity: "25 kg",
        applicableProducts: "Ground spice powders, Sortex seeds & food-industrial lots",
      },
      {
        type: "Nitrogen-Flushed Foil Pouches in Cartons",
        capacity: "1 kg / 2.5 kg / 5 kg (10 kg master)",
        applicableProducts: "Green cardamom & high-aroma whole spices",
      },
      {
        type: "Retail Pouches & PET Jars",
        capacity: "100 g – 1 kg",
        applicableProducts: "Ground spices & blended masalas (private label)",
      },
    ],
    qualitySummary:
      "Spice quality programs address destination food-safety thresholds alongside physical cleanliness and aroma retention.",
    qualityPoints: [
      "Confirm destination MRL, aflatoxin, microbiology and sterilization requirements upfront",
      "Evaluate physical cleanliness, volatile oil, curcumin or ASTA colour on lot samples",
      "Coordinate NABL/SGS/Bureau Veritas laboratory testing prior to container dispatch",
      "Ensure moisture-barrier inner liners and intact export markings on all bulk packs",
    ],
    faqs: [
      {
        q: "Do you supply both whole and ground spices?",
        a: "Yes. We supply whole spices, seeds and herbs as well as finely milled spice powders and custom masala blends.",
      },
      {
        q: "Can you meet EU-MRL or US ASTA cleanliness standards?",
        a: "Yes, destination regulatory requirements (such as EU MRLs or ASTA cleanliness) are reviewed before procurement and verified via accredited lab testing when specified.",
      },
      {
        q: "Is steam sterilization available for spices?",
        a: "ETO-free steam sterilization can be coordinated with processing partners for ground and whole spices where required by the buyer or destination.",
      },
      {
        q: "What minimum order quantity applies to spices?",
        a: "Bulk orders are typically 20ft or 40ft FCL; however, mixed-spice container consolidation or air-cargo trials for high-value spices like cardamom can be discussed.",
      },
      {
        q: "Which laboratory tests can be arranged?",
        a: "Commonly requested tests include pesticide residues (MRL), aflatoxins, Sudan dye/adulteration screening, moisture, volatile oil and microbiological counts.",
      },
      {
        q: "Can you pack spices under private label?",
        a: "Yes. Retail pouches, PET jars and branded bulk bags can be arranged subject to MOQ and artwork approval.",
      },
    ],
    relatedFilters: ["oilseeds", "pulses", "nuts", "other"],
    ctaHeading: "Discuss Your Spice Import Requirements",
    ctaDescription:
      "Share your spice variety, whole or ground form, cleanliness grade, testing requirements and destination port to receive a tailored commercial quotation.",
  },

  produce: {
    slug: "fruits-vegetables",
    seoTitle: "Fresh Fruits & Vegetables Exporter from India | Sheshaan Global",
    metaDescription:
      "Indian fresh onions, green chillies, potatoes, garlic, grapes, pomegranates, mangoes and bananas exported via reefer sea freight and air cargo.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Fruits & Vegetables",
    subtitle: "Fresh & Dehydrated Produce for Global Markets",
    heroDescription:
      "Source calibrated Indian fresh onions, green chillies, potatoes, garlic, table grapes, pomegranates, Cavendish bananas and seasonal mangoes—packed for reefer sea and air-cargo transit.",
    heroImage: "products/fruits-vegetables.webp",
    overviewParagraphs: [
      "Sheshaan Global supplies fresh and dehydrated Indian fruits and vegetables to international produce importers, supermarket chains, wholesale markets and foodservice distributors. Key lines include Nashik red and white onions, G4 green chillies, Deesa potatoes, Mandsaur garlic, Thompson seedless grapes, Bhagwa pomegranates, G9 Cavendish bananas, Alphonso/Kesar mangoes and Mahuva dehydrated onion and garlic.",
      "Fresh produce is graded by size, colour, Brix/maturity and visual defect tolerances, pre-cooled at packhouses and packed in ventilated leno mesh bags or 5-ply telescopic corrugated cartons. Shipments are coordinated via controlled-temperature reefer containers (20ft/40ft HC) or air cargo through Nhava Sheva (JNPT), Mundra, Chennai and Mumbai/Ahmedabad airports.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Coordinated across Nashik, Mahuva, Deesa, Solapur & Konkan clusters.",
      },
      {
        title: "Bulk Supply",
        detail: "40ft HC reefer containers & consolidated air-cargo consignments.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Calibrated sizing, pre-cooling & cold-chain temperature control.",
      },
      {
        title: "Export Documentation",
        detail: "Phytosanitary, COO, GlobalG.A.P./residue checks where required.",
      },
    ],
    specMatrix: [
      {
        parameter: "Size",
        notes: "Calibrated diameter (mm), fruit weight (g) or carton count agreed per market.",
      },
      {
        parameter: "Grade",
        notes: "Class I export grade sorted for uniformity and market presentation.",
      },
      {
        parameter: "Freshness",
        notes: "Harvest-to-packhouse turnaround and curing (for onions/garlic/potatoes).",
      },
      {
        parameter: "Maturity",
        notes: "TSS (°Brix), dry matter or colour-turning stage verified before harvest.",
      },
      {
        parameter: "Visual defects",
        notes: "Tolerances for bruising, skin blemishes, sprouting or mechanical damage.",
      },
      {
        parameter: "Packaging",
        notes: "Ventilated leno mesh bags, 5-ply telescopic cartons, punnets or MAP liners.",
      },
      {
        parameter: "Storage conditions",
        notes: "Pre-cooling protocol, relative humidity and ventilation settings.",
      },
      {
        parameter: "Temperature requirements",
        notes: "Reefer container set-point temperature confirmed for the specific commodity.",
      },
    ],
    sourcingSummary:
      "Produce is sourced seasonally across Maharashtra (Nashik, Solapur, Jalgaon, Ratnagiri), Gujarat (Mahuva, Deesa, Junagadh), Madhya Pradesh (Mandsaur) and southern clusters through regional packhouse partners.",
    packagingSummary:
      "Ventilation, stacking strength and moisture management are critical for perishable transit.",
    packagingRows: [
      {
        type: "Ventilated Leno Mesh Bags",
        capacity: "5 kg / 10 kg / 20 kg / 25 kg / 50 kg",
        applicableProducts: "Fresh red/white/pink onions, potatoes, garlic",
      },
      {
        type: "5-Ply Ventilated Corrugated Cartons",
        capacity: "3.5 kg – 13.5 kg",
        applicableProducts: "Green chillies, pomegranates, mangoes, bananas, okra",
      },
      {
        type: "Clamshell Punnets in Master Cartons",
        capacity: "5 kg (10 x 500 g)",
        applicableProducts: "Seedless table grapes & retail-ready fruit",
      },
      {
        type: "Double Poly-Lined Cartons",
        capacity: "14 kg / 20 kg / 25 kg",
        applicableProducts: "Dehydrated onion & garlic flakes, granules and powder",
      },
    ],
    qualitySummary:
      "Perishable produce requires strict pre-cooling, sizing calibration, residue compliance and cold-chain discipline.",
    qualityPoints: [
      "Confirm size calibration, Brix/maturity targets and curing requirements before harvest",
      "Verify packhouse grading, carton ventilation and palletization before reefer stuffing",
      "Coordinate pesticide residue (MRL) and phytosanitary inspection for destination rules",
      "Monitor reefer temperature set-points and ventilation settings at container sealing",
    ],
    faqs: [
      {
        q: "Which fresh produce items are available year-round vs. seasonal?",
        a: "Onions, green chillies, bananas and dehydrated onion/garlic have broad multi-month availability, whereas mangoes and table grapes are strictly seasonal. Check our Trade Intelligence calendar or inquire for current windows.",
      },
      {
        q: "Do you ship via both sea reefer and air cargo?",
        a: "Yes. Bulk volumes move in 20ft/40ft HC reefer containers, while perishable air-freight consignments can be arranged via Mumbai, Ahmedabad, Delhi or Chennai airports.",
      },
      {
        q: "Can buyers specify onion or fruit size calibration?",
        a: "Yes. Size bands (e.g., 45–55mm or 55mm+ for onions, fruit counts per carton for pomegranates/mangoes) are agreed in the commercial offer.",
      },
      {
        q: "How is cold-chain integrity managed?",
        a: "Commodities are pre-cooled at origin packhouses and loaded into pre-cooled reefer containers set to commodity-specific temperature and humidity parameters.",
      },
      {
        q: "What packaging is used for fresh produce?",
        a: "Depending on the product, we use ventilated leno mesh bags, 5-ply corrugated cartons, clamshell punnets and MAP/SO2 liners where appropriate.",
      },
    ],
    relatedFilters: ["spices", "nuts", "other", "pulses"],
    ctaHeading: "Planning Fresh Produce Imports from India?",
    ctaDescription:
      "Share your commodity, size calibration, packing weight, reefer or air-cargo preference and destination port to confirm seasonal availability and pricing.",
  },

  nuts: {
    slug: "dry-fruits-nuts",
    seoTitle: "Indian Nuts & Dry Fruits Exporter | Sheshaan Global",
    metaDescription:
      "Bulk Indian cashew kernels (W180, W240, W320), HPS peanuts, almonds, raisins and Mithila Phool Makhana (fox nuts) for international food & retail buyers.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Nuts & Dry Fruits",
    subtitle: "Graded Kernels, Peanuts & Specialty Dry Produce",
    heroDescription:
      "Source Indian cashew kernels, HPS peanuts/groundnuts, raisins and Mithila Phool Makhana (fox nuts) graded to international count, moisture and aflatoxin requirements.",
    heroImage: "products/nuts-dry-fruits.webp",
    overviewParagraphs: [
      "Sheshaan Global supplies Indian-origin nuts and dry fruits—including whole white cashew kernels (W180, W240, W320), Bold and Java HPS groundnuts, raisins, almonds and GI-region Mithila Phool Makhana (fox nuts)—to international snack manufacturers, roasters, confectionery producers and retail packers.",
      "Lots are sourced from established processing hubs in Konkan/Vengurla, Mangalore, Kollam, Saurashtra (Gujarat) and Bihar. Products are graded by kernel count, diameter and defect limits, and packed in nitrogen/CO2-flushed flexi-pouches, vacuum packs, tins or moisture-barrier cartons to preserve crunch and prevent rancidity. Third-party aflatoxin and moisture testing are coordinated to match destination import regulations.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Sourced from Konkan, Kollam, Mangalore, Saurashtra & Bihar clusters.",
      },
      {
        title: "Bulk Supply",
        detail: "20ft/40ft FCL and consolidated shipments for processors & packers.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Graded by AFI/HPS kernel counts, moisture & defect limits.",
      },
      {
        title: "Export Documentation",
        detail: "Phytosanitary, COO, aflatoxin COA & third-party inspection.",
      },
    ],
    specMatrix: [
      {
        parameter: "Grade",
        notes: "AFI cashew grades (W180, W240, W320), Bold/Java HPS or Makhana star grades.",
      },
      {
        parameter: "Kernel size",
        notes: "Sieve calibration or popped diameter (mm) verified against target grade.",
      },
      {
        parameter: "Count",
        notes: "Kernels per pound (e.g., 220–240/lb for W240) or counts per ounce.",
      },
      {
        parameter: "Moisture",
        notes: "Low moisture tolerance to prevent mould growth and preserve crispness.",
      },
      {
        parameter: "Broken percentage",
        notes: "Maximum splits, butts and broken pieces allowed in whole-kernel grades.",
      },
      {
        parameter: "Defects",
        notes: "Spotted, scorched, shrivelled or insect-damaged kernel limits.",
      },
      {
        parameter: "Contamination testing",
        notes: "Aflatoxin B1 / total aflatoxin and peroxide value testing where required.",
      },
    ],
    sourcingSummary:
      "Cashew kernels are sourced from Kollam, Mangalore and Konkan; groundnuts from Saurashtra (Rajkot, Junagadh, Gondal); and Phool Makhana from Mithila (Darbhanga, Madhubani) in Bihar.",
    packagingSummary:
      "Vacuum and gas-flushed barrier packaging is essential to protect kernels against oxidation and moisture.",
    packagingRows: [
      {
        type: "CO2/N2 Flushed Flexi-Pouches in Cartons",
        capacity: "2 x 11.34 kg (22.68 kg / 50 lbs)",
        applicableProducts: "Cashew kernels (W180, W240, W320)",
      },
      {
        type: "Vacuum-Packed Barrier Bags in Cartons",
        capacity: "25 kg (2 x 12.5 kg)",
        applicableProducts: "Export-grade Bold & Java peanuts / groundnuts",
      },
      {
        type: "Moisture-Barrier Poly-Lined Cartons",
        capacity: "8 kg – 10 kg",
        applicableProducts: "Mithila Phool Makhana (fox nuts)",
      },
      {
        type: "Retail Vacuum / Nitrogen Pouches & Tins",
        capacity: "250 g – 1 kg / 5 kg – 10 kg",
        applicableProducts: "Cashews, raisins, almonds & retail nut packs",
      },
    ],
    qualitySummary:
      "Nut and dry-fruit quality protocols prioritize moisture control, kernel integrity and mycotoxin compliance.",
    qualityPoints: [
      "Confirm kernel count grade, broken/defect limits and roasting/raw state before quoting",
      "Coordinate accredited aflatoxin (B1 & total) and moisture lab testing per destination",
      "Verify vacuum seal or nitrogen-flush integrity on flexi-pouches and tins",
      "Ensure clean, dry, odour-free container stuffing",
    ],
    faqs: [
      {
        q: "Which cashew grades do you supply?",
        a: "We coordinate whole white cashew kernels including W180, W240 and W320 (as well as splits/pieces on request) graded to AFI standards.",
      },
      {
        q: "Do you provide aflatoxin test reports for peanuts and nuts?",
        a: "Yes. Accredited third-party aflatoxin B1 and total aflatoxin testing can be arranged for each lot prior to shipment when required by the buyer or destination.",
      },
      {
        q: "How are cashew kernels and peanuts packed for export?",
        a: "Cashews are typically packed in 2 x 11.34 kg CO2/N2-flushed pouches inside master cartons or tins; peanuts are packed in 25 kg vacuum-packed bags or 50 kg jute bags.",
      },
      {
        q: "What grades of Phool Makhana (fox nuts) are available?",
        a: "Makhana is available in graded sizes (such as 5+ Suta and 6+ Suta, 16mm–22mm+) in moisture-barrier cartons or retail pouches.",
      },
    ],
    relatedFilters: ["spices", "oilseeds", "other", "produce"],
    ctaHeading: "Sourcing Indian Nuts & Dry Fruits in Bulk?",
    ctaDescription:
      "Share your required kernel grade, count, aflatoxin testing requirements, packaging format and destination port for a customized export quotation.",
  },

  grains: {
    slug: "grains-cereals",
    seoTitle: "Indian Grains & Cereals Exporter | Sheshaan Global",
    metaDescription:
      "Bulk Indian milling wheat, durum wheat, non-GMO yellow maize, sorghum (jowar), pearl millet (bajra), finger millet (ragi), barley and quinoa.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Grains & Cereals",
    subtitle: "Milling Grains, Maize & Traditional Millets",
    heroDescription:
      "Explore our Indian grains and cereals portfolio—including milling and durum wheat, non-GMO yellow maize, sorghum, bajra, ragi, barley and amaranth—for food and industrial procurement.",
    heroImage: "products/grains-cereals.webp",
    overviewParagraphs: [
      "Sheshaan Global coordinates bulk supply of Indian grains and cereals for flour millers, food manufacturers, animal-feed formulators and commodity distributors. Our portfolio spans milling and durum wheat, non-GMO yellow maize (corn), sorghum (jowar), pearl millet (bajra), finger millet (ragi), barley, quinoa and amaranth (rajgira).",
      "Grains are sourced from producing regions in Madhya Pradesh, Gujarat, Rajasthan, Karnataka and Maharashtra. Before issuing a commercial offer, we verify applicable DGFT export policies alongside buyer-specified parameters such as moisture, test weight, protein, starch, foreign matter and non-GMO requirements, packing in 25 kg or 50 kg PP woven/jute bags or container liners.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Coordinated across MP, Gujarat, Rajasthan, Karnataka & Maharashtra.",
      },
      { title: "Bulk Supply", detail: "20ft and 40ft containerised bag or liner shipments." },
      {
        title: "Specification-Based Quality",
        detail: "Verified for moisture, test weight, purity & non-GMO status.",
      },
      {
        title: "Export Documentation",
        detail: "Phytosanitary, COO, COA & non-GMO certificates where applicable.",
      },
    ],
    specMatrix: [
      {
        parameter: "Moisture",
        notes: "Controlled maximum moisture percentage for safe bulk storage and transit.",
      },
      { parameter: "Purity", notes: "Machine-cleaned or Sortex-cleaned grain purity percentage." },
      {
        parameter: "Test weight",
        notes: "Hectolitre weight (kg/hl) confirmed for milling wheat and maize grades.",
      },
      {
        parameter: "Foreign matter",
        notes: "Maximum permissible chaff, stones and extraneous seeds.",
      },
      {
        parameter: "Damaged grains",
        notes: "Limits on broken, sprouted, heat-damaged or weevil-bored kernels.",
      },
      {
        parameter: "Intended application",
        notes: "Human food milling, brewing, snack manufacturing or feed-grade end use.",
      },
    ],
    sourcingSummary:
      "Wheat is sourced from Madhya Pradesh, Gujarat and Rajasthan; maize from Karnataka, Telangana, Madhya Pradesh and Bihar; and millets from Rajasthan, Maharashtra and Karnataka.",
    packagingSummary:
      "Grains are packed for heavy-duty bulk handling with food-grade liner options where required.",
    packagingRows: [
      {
        type: "New PP Woven Bags",
        capacity: "25 kg / 50 kg",
        applicableProducts: "Wheat, yellow maize, sorghum, millets, barley",
      },
      {
        type: "Jute Bags",
        capacity: "50 kg",
        applicableProducts: "Milling wheat & traditional grain exports",
      },
      {
        type: "Bulk-in-Container with Liner",
        capacity: "20ft / 40ft FCL",
        applicableProducts: "Industrial maize & bulk grain shipments",
      },
    ],
    qualitySummary:
      "Grain quality checks align physical milling parameters with destination mycotoxin and non-GMO standards.",
    qualityPoints: [
      "Verify current Indian DGFT export policy status prior to commercial quotation",
      "Confirm protein, test weight, moisture and intended application with the buyer",
      "Arrange non-GMO PCR testing and aflatoxin/mycotoxin analysis where specified",
      "Inspect container liners, bag stitching and phytosanitary compliance prior to dispatch",
    ],
    faqs: [
      {
        q: "Which grains and millets do you supply?",
        a: "We supply milling and durum wheat, non-GMO yellow maize, sorghum (jowar), pearl millet (bajra), finger millet (ragi), barley, quinoa and amaranth, subject to export policy and seasonal availability.",
      },
      {
        q: "Is Indian maize non-GMO?",
        a: "Indian maize is non-GMO; non-GMO PCR test certificates can be coordinated via accredited laboratories when required.",
      },
      {
        q: "Are wheat exports subject to Indian government restrictions?",
        a: "Yes. Indian wheat export regulations change periodically; we verify current DGFT policy feasibility before issuing any offer.",
      },
      {
        q: "What packaging is used for bulk grains?",
        a: "Standard formats are 25 kg or 50 kg new PP woven bags, 50 kg jute bags, or bulk-in-container with a food-grade liner.",
      },
    ],
    relatedFilters: ["pulses", "rice", "oilseeds", "other"],
    ctaHeading: "Sourcing Indian Grains & Cereals in Bulk?",
    ctaDescription:
      "Share your grain specification, intended application (food or feed), quantity, packing preference and destination port for a feasibility check and quotation.",
  },

  oilseeds: {
    slug: "oilseeds",
    seoTitle: "Indian Oilseeds Exporter (Sesame, Soybean, Mustard) | Sheshaan Global",
    metaDescription:
      "Bulk Indian white and black sesame seeds, non-GMO soybeans, yellow and black mustard seeds, flaxseed, chia, pumpkin and castor seeds for export.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Oilseeds",
    subtitle: "Hulled, Natural & Sortex-Cleaned Oilseeds",
    heroDescription:
      "Explore our Indian oilseeds catalogue—including white and black sesame, non-GMO soybeans, mustard seeds, flaxseed, chia seeds, pumpkin seeds and castor seeds—for oil crushing, bakery and food processing.",
    heroImage: "products/oilseeds.webp",
    overviewParagraphs: [
      "Sheshaan Global supplies Indian-origin oilseeds to international oil crushers, tahini and bakery manufacturers, condiment producers and food ingredient importers. Our range covers natural and hulled white sesame, black sesame, non-GMO yellow soybeans, black/brown and yellow mustard seeds, flaxseed (linseed), chia seeds, pumpkin seeds, watermelon seeds and castor seeds.",
      "Sourced across Gujarat, Rajasthan and Madhya Pradesh, oilseeds are cleaned to buyer-specified Sortex purity (e.g., 99.5%–99.95% for sesame) and evaluated for moisture, admixture, free fatty acids and oil content where verified. Shipments are packed in 25 kg or 50 kg PP woven bags, multi-wall kraft bags or 1 MT FIBC jumbo bags with accredited lab testing arranged as required.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Coordinated across Gujarat, Rajasthan & Madhya Pradesh oilseed hubs.",
      },
      {
        title: "Bulk Supply",
        detail: "20ft and 40ft containerised supply in bags or jumbo FIBC totes.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Aligned on Sortex purity, moisture, oil content & non-GMO limits.",
      },
      {
        title: "Export Documentation",
        detail: "Phytosanitary, COO, Salmonella/MRL & non-GMO lab reports.",
      },
    ],
    specMatrix: [
      {
        parameter: "Purity",
        notes: "Machine-cleaned or Sortex purity (e.g., 99.5% to 99.95% for sesame).",
      },
      {
        parameter: "Moisture",
        notes: "Low moisture limit to protect oil quality and prevent heating in transit.",
      },
      {
        parameter: "Foreign matter",
        notes: "Maximum permissible stones, stalks and extraneous seed admixture.",
      },
      {
        parameter: "Oil content",
        notes: "Natural oil percentage verified where required for crushing grades.",
      },
      {
        parameter: "Seed characteristics",
        notes: "Hulled vs. natural, colour uniformity, bold seed size and FFA/peroxide limits.",
      },
      {
        parameter: "Testing requirements",
        notes: "Salmonella, ETO/MRL screening, aflatoxin or PCR non-GMO testing as required.",
      },
    ],
    sourcingSummary:
      "Oilseeds are coordinated from Gujarat (Unjha, Rajkot, Banaskantha), Rajasthan (Alwar, Bharatpur, Sri Ganganagar) and Madhya Pradesh (Indore, Ujjain).",
    packagingSummary:
      "Packaging prevents moisture pickup and seed leakage during multi-week ocean voyages.",
    packagingRows: [
      {
        type: "Multi-Wall Kraft Paper Bags",
        capacity: "25 kg",
        applicableProducts: "Hulled & Sortex white sesame, flaxseed, chia, mustard",
      },
      {
        type: "New PP Woven Bags",
        capacity: "25 kg / 50 kg",
        applicableProducts: "Natural sesame, non-GMO soybeans, mustard, castor seeds",
      },
      {
        type: "Jumbo FIBC Bags",
        capacity: "900 kg / 1,000 kg",
        applicableProducts: "Industrial soybeans & crushing-grade oilseeds",
      },
    ],
    qualitySummary:
      "Oilseed shipments require tight purity, microbiological (especially Salmonella for sesame) and MRL verification.",
    qualityPoints: [
      "Confirm natural vs. hulled state, Sortex purity level and intended food or crushing use",
      "Coordinate Salmonella, MRL/ETO and non-GMO PCR testing where required by destination",
      "Verify low moisture levels and intact kraft/PP bag seals before container loading",
      "Provide Certificate of Analysis and Phytosanitary documents with shipment handover",
    ],
    faqs: [
      {
        q: "Do you supply both natural and hulled sesame seeds?",
        a: "Yes. Natural white, hulled white and black sesame seeds can be supplied in Sortex-cleaned grades, subject to lot availability.",
      },
      {
        q: "Are your soybeans non-GMO?",
        a: "Yes, Indian soybeans are non-GMO, and accredited PCR non-GMO test reports can be arranged upon buyer request.",
      },
      {
        q: "What microbiological or residue tests are available for oilseeds?",
        a: "Third-party testing for Salmonella, E. coli, pesticide residues (MRLs), aflatoxins and oil content can be coordinated with accredited labs.",
      },
      {
        q: "What packaging is standard for sesame and mustard?",
        a: "25 kg multi-wall kraft paper bags or 25 kg/50 kg new PP woven bags are standard; 1 MT jumbo bags are available for industrial lots.",
      },
    ],
    relatedFilters: ["spices", "grains", "pulses", "nuts"],
    ctaHeading: "Looking to Source Indian Oilseeds in Bulk?",
    ctaDescription:
      "Share your oilseed type, purity grade, testing requirements, packaging and destination port so our export desk can prepare a commercial offer.",
  },

  other: {
    slug: "other-agricultural-commodities",
    seoTitle: "Other Indian Agricultural Commodities Exporter | Sheshaan Global",
    metaDescription:
      "Source mature brown coconuts (CDB registered), Kolhapur jaggery, cane sugar, Indian tea, green coffee beans, guar gum, psyllium husk and agricultural inputs.",
    eyebrow: "Indian Agricultural Commodities",
    heading: "Other Agricultural Commodities",
    subtitle: "Coconuts, Sweeteners, Beverages & Specialty Agro Products",
    heroDescription:
      "Explore our specialty Indian agricultural portfolio—including CDB-registered mature brown coconuts, chemical-free jaggery, cane sugar, tea, green coffee beans, guar gum and psyllium husk.",
    heroImage: "products/other-commodities.webp",
    overviewParagraphs: [
      "Beyond staple grains, pulses and spices, Sheshaan Global exports a curated range of Indian agricultural commodities for food, beverage and industrial buyers. Key offerings include Coconut Development Board (CDB) registered mature semi-husked coconuts from Pollachi and coastal Karnataka, chemical-free Kolhapur jaggery, ICUMSA cane sugar, Assam/Darjeeling/Nilgiri tea, Arabica and Robusta green coffee beans, guar gum powder and psyllium husk.",
      "Each specialty commodity follows product-specific grading—such as nut weight and circumference for coconuts, ICUMSA colour and polarization for sugar, screen size and cup score for coffee, or viscosity for guar gum—with packaging and export documentation aligned to buyer and destination requirements.",
    ],
    trustStrip: [
      {
        title: "Agricultural Sourcing",
        detail: "Pollachi, Kolhapur, Chikmagalur, Assam & Rajasthan origin clusters.",
      },
      {
        title: "Bulk Supply",
        detail: "Containerised export supply tailored to each commodity's handling rules.",
      },
      {
        title: "Specification-Based Quality",
        detail: "Product-specific grading (ICUMSA, viscosity, nut weight, screen size).",
      },
      {
        title: "Export Documentation",
        detail: "CDB/APEDA/FSSAI compliance and shipment-specific certificates.",
      },
    ],
    specMatrix: [
      {
        parameter: "Commodity grade",
        notes:
          "Product-specific benchmark (e.g., ICUMSA 45, 550–650g coconut, Screen 17/18 coffee).",
      },
      {
        parameter: "Moisture",
        notes: "Controlled moisture levels tailored to jaggery, sugar, tea, coffee or gums.",
      },
      {
        parameter: "Purity & processing",
        notes: "Chemical-free, refined, unbleached or hydrocolloid mesh specification.",
      },
      {
        parameter: "Packaging format",
        notes:
          "Mesh bags (coconuts), GrainPro jute (coffee), foil-lined sacks (tea) or valve bags.",
      },
      {
        parameter: "Compliance",
        notes: "CDB registration (coconuts), phytosanitary and destination food-safety rules.",
      },
    ],
    sourcingSummary:
      "Coconuts are sourced from Pollachi (Tamil Nadu) and coastal Karnataka; sugar and jaggery from Maharashtra; coffee from Chikmagalur/Coorg; tea from Assam, Darjeeling and Nilgiris; and guar gum from Rajasthan.",
    packagingSummary:
      "Specialty commodities require tailored barrier or ventilated packaging depending on moisture sensitivity and shelf life.",
    packagingRows: [
      {
        type: "PP Woven / Leno Mesh Bags",
        capacity: "25 nuts (~13–15 kg) or 25/50 kg",
        applicableProducts: "Mature brown coconuts, cane sugar (with PE liner)",
      },
      {
        type: "Jute Bags with Hermetic Inner Liner",
        capacity: "60 kg",
        applicableProducts: "Green coffee beans (Arabica & Robusta)",
      },
      {
        type: "Aluminum-Foil Lined Multi-Wall Sacks",
        capacity: "30 kg / 35 kg",
        applicableProducts: "Assam CTC, Darjeeling & Nilgiri bulk tea",
      },
      {
        type: "Multi-Wall Paper Valve / Retail Packs",
        capacity: "25 kg / 500 g – 1 kg",
        applicableProducts: "Guar gum powder, psyllium husk, jaggery cubes/powder",
      },
    ],
    qualitySummary:
      "Quality checks are customized to each specialty line, from coconut maturity and copra density to sugar polarization and tea/coffee sensory grading.",
    qualityPoints: [
      "Confirm product-specific grade benchmarks (ICUMSA, nut weight, viscosity, mesh) upfront",
      "Verify moisture-barrier or ventilated packaging suited to transit climate",
      "Coordinate CDB, phytosanitary or accredited lab COA documentation as required",
      "Inspect container loading and pallet/bag integrity before handover",
    ],
    faqs: [
      {
        q: "Are you registered with the Coconut Development Board (CDB)?",
        a: "Yes. Sheshaan Global holds Coconut Development Board registration, which can be inspected in our Trade Compliance section.",
      },
      {
        q: "How are mature brown coconuts packed and loaded?",
        a: "Semi-husked mature coconuts (typically 550g–650g) are packed 25 nuts per PP/leno mesh bag or loaded loose/bagged in 20ft or 40ft containers.",
      },
      {
        q: "Can you supply chemical-free jaggery in retail packs?",
        a: "Yes, Kolhapur jaggery blocks, cubes and powder can be supplied in bulk cartons or retail PET jars/pouches subject to MOQ.",
      },
      {
        q: "How are green coffee beans and bulk teas protected in transit?",
        a: "Green coffee beans are packed in 60 kg jute bags with hermetic barrier liners, and bulk teas in aluminum-foil lined multi-wall paper sacks.",
      },
    ],
    relatedFilters: ["spices", "nuts", "produce", "grains"],
    ctaHeading: "Sourcing Specialty Indian Agricultural Commodities?",
    ctaDescription:
      "Share your commodity requirement, technical grade, packaging format and destination port with our export desk for a tailored quotation.",
  },
};

const LEGACY_TO_PORTFOLIO: Record<string, PortfolioFilter> = {
  "fresh-vegetables": "produce",
  "fresh-fruits": "produce",
  "spices-herbs": "spices",
  "grains-pulses": "grains",
  "dry-fruits-nuts": "nuts",
};

export function getCategoryConfig(slug: string, filter?: PortfolioFilter): CategoryConfig {
  if (filter && CATEGORY_CONFIGS[filter]) return CATEGORY_CONFIGS[filter];
  const mapped = LEGACY_TO_PORTFOLIO[slug];
  if (mapped) return CATEGORY_CONFIGS[mapped];
  return CATEGORY_CONFIGS.pulses;
}
