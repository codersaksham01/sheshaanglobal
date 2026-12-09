export const aboutSections = [
  ["overview", "Overview"],
  ["leadership", "Leadership"],
  ["sourcing", "Sourcing"],
  ["quality", "Quality"],
  ["compliance", "Compliance"],
  ["transactions", "Export Process"],
  ["markets", "Global Markets"],
  ["buyer-resources", "Buyer Resources"],
] as const;

export const sourcingRegions = [
  [
    "Maharashtra",
    74,
    19.5,
    "Nashik onions and grapes, Pune vegetables, Sangli turmeric, Solapur pomegranates, Jalgaon bananas and Konkan mangoes.",
  ],
  [
    "Gujarat",
    72,
    23,
    "Unjha cumin, Mahuva dehydrated onions, Deesa potatoes, Gondal coriander and Gir mangoes.",
  ],
  [
    "Rajasthan",
    74,
    26.2,
    "Jodhpur cumin, Kota coriander and garlic, and fenugreek from Rajasthan producing regions.",
  ],
  [
    "Madhya Pradesh",
    77.6,
    23.8,
    "Garlic from Mandsaur and Neemuch, with soybean sourcing subject to availability.",
  ],
  [
    "Punjab & northern India",
    75.5,
    30.8,
    "Basmati rice from Punjab, Haryana and Uttar Pradesh, and wheat from northern producing regions.",
  ],
  [
    "Southern India",
    78.5,
    13.7,
    "Pollachi coconuts, Erode and Salem turmeric, Guntur chillies, Idukki cardamom, and black pepper from Kerala and Karnataka.",
  ],
] as const;

export const values = [
  ["Commercial integrity", "Define the prices, scope and terms of an offer in writing."],
  ["Quality commitment", "Use the agreed specification to guide procurement and inspection."],
  ["Accountability", "Give buyers a clear point of contact for decisions and shipment updates."],
  ["Long-term partnerships", "Keep specifications and trade records available for repeat orders."],
  ["Responsible sourcing", "Consider traceability, product suitability and supplier capabilities."],
  ["Customer focus", "Work from the buyer’s end use, destination and procurement requirements."],
];

export const procurementSteps = [
  [
    "Commodity requirement review",
    "Confirm commodity, grade, order quantity, packaging, destination and delivery window.",
  ],
  [
    "Supplier identification",
    "Identify producers, processors and supply partners suited to the product and origin.",
  ],
  [
    "Grade & specification confirmation",
    "Review moisture, purity, sizing, tolerances and buyer-specific technical requirements.",
  ],
  [
    "Availability assessment",
    "Confirm crop availability, harvest window and volume readiness against the order timeline.",
  ],
  [
    "Price & commercial evaluation",
    "Compare origin options, packing costs, lead time and commercial terms before quoting.",
  ],
  [
    "Quality verification arrangements",
    "Agree lot sampling, pre-shipment checks and any third-party laboratory testing.",
  ],
  [
    "Packaging capability review",
    "Verify pack format, net weight, bag or carton strength and private-label readiness.",
  ],
  [
    "Procurement confirmation",
    "Record the agreed lot, packing, inspection and commercial responsibilities before ordering.",
  ],
];

export const qualityStages = [
  [
    "Requirement definition",
    "Agree specification, grade, volume, destination and intended application.",
  ],
  [
    "Product evaluation",
    "Review moisture, purity, foreign matter, broken percentage, grain length, size, colour, freshness, defects and adulteration indicators where relevant.",
  ],
  [
    "Packing verification",
    "Check net weight, material, dimensions, labels, buyer artwork, packaging integrity and storage requirements.",
  ],
  [
    "Third-party testing",
    "Discuss independent inspections or tests for moisture, pesticide residues, aflatoxins, microbiology, heavy metals or rice varietal purity as required.",
  ],
  [
    "Pre-shipment verification",
    "Review the agreed product, quantity, documentation and packaging before dispatch.",
  ],
];

export const qualityMatrix = [
  ["Rice", "Broken percentage, moisture, grain length, foreign matter and grade"],
  ["Pulses", "Size, count, moisture, purity, damaged grains and foreign matter"],
  ["Spices", "Purity, moisture, active compounds, residues and contamination"],
  ["Fresh produce", "Size, freshness, defects, maturity and temperature"],
  ["Nuts", "Grade, kernel size, moisture, damage and applicable aflatoxin requirements"],
  ["Oilseeds", "Purity, moisture, foreign matter and seed-specific characteristics"],
];

export const shipmentDocuments = [
  [
    "Proforma invoice",
    "Records the proposed product, quantity, pricing and terms before order confirmation.",
  ],
  ["Commercial invoice", "Records the transaction for the buyer, payment and customs clearance."],
  ["Packing list", "Details package count, dimensions, weights and packing configuration."],
  ["Certificate of origin", "Establishes origin for applicable customs and trade requirements."],
  [
    "Bill of lading or air waybill",
    "Records the carrier’s receipt and details the relevant transport.",
  ],
  [
    "Phytosanitary certificate",
    "Supports plant-health clearance when required for the commodity and destination.",
  ],
  ["Fumigation certificate", "Records treatment where specified for the shipment."],
  ["Certificate of analysis", "Reports agreed test parameters for an identified sample or lot."],
  ["Third-party inspection report", "Records the scope and findings of an independent check."],
  [
    "Insurance certificate",
    "Documents cargo cover when required under the agreed insured trade terms.",
  ],
  [
    "Other destination documents",
    "Any further health, label or import documents are reviewed for the specific order.",
  ],
];

export const transactionSteps = [
  ["Buyer requirement", "Receive the commodity, grade, quantity, packing, destination and timing."],
  [
    "Technical review",
    "Review the specification, availability, packing and destination requirements.",
  ],
  [
    "Commercial quotation",
    "Confirm offered grade, quantity, price, trade terms and validity period.",
  ],
  ["Order confirmation", "Agree the purchase order or contract, including payment arrangements."],
  ["Procurement", "Coordinate goods with suitable producers, processors and suppliers."],
  [
    "Quality & packaging",
    "Review the lot, packing and inspection against the confirmed requirements.",
  ],
  ["Documentation", "Prepare the commercial and export documents applicable to the order."],
  ["Dispatch & shipment", "Coordinate dispatch and handover through authorized service providers."],
  [
    "Post-shipment support",
    "Share milestones and hand over documents through the agreed channels.",
  ],
];

export const commercialTerms = [
  [
    "Minimum order quantities & trial orders",
    "Minimum quantities depend on the commodity, grade, packaging and shipment mode. Trial orders may be discussed for select products subject to commercial feasibility.",
  ],
  [
    "Samples & commodity availability",
    "Sample availability depends on the crop, season and destination import rules; courier freight is covered by the buyer under the sample policy. Crop availability is confirmed per inquiry.",
  ],
  [
    "Quotation validity & payment arrangements",
    "Quotation validity reflects market and crop conditions and is stated in each written offer. Letters of credit at sight and telegraphic transfer options are confirmed per transaction.",
  ],
  [
    "Trade terms (Incoterms)",
    "EXW, FOB, CFR and CIF can be discussed where commercially offered for the commodity and route. The named port or delivery point is specified in the quotation.",
  ],
  [
    "Packaging customization & inspection",
    "Custom pack sizes, private-label artwork and third-party inspection or testing arrangements are reviewed against order volume and confirmed before procurement.",
  ],
  [
    "Shipment timelines & document availability",
    "Indicative dispatch schedules and the required commercial, origin, phytosanitary or testing documents are agreed in writing before order confirmation.",
  ],
];

export const packagingFormats = [
  "Polypropylene (PP) woven bags",
  "Jute bags",
  "Leno mesh bags",
  "Corrugated cartons",
  "Bulk containerised & jumbo bags",
  "Retail-ready pouches & packs",
  "Palletized cargo",
  "Private-label buyer packaging",
] as const;

export const packagingSpecs = [
  "Net weight & gross weight",
  "Packaging material & ply strength",
  "Bag or carton dimensions",
  "Destination labelling & language rules",
  "Pallet configuration & strapping",
  "Container loadability",
  "Buyer-supplied artwork & barcodes",
] as const;

export const exportExecutionActivities = [
  "Supplier dispatch coordination",
  "Export packing & palletization",
  "Inland transportation arrangements",
  "Container planning & booking",
  "Licensed customs agent (CHA) coordination",
  "Export customs documentation",
  "Shipping line coordination",
  "Shipment status communication",
  "Commercial & shipping document handover",
] as const;

export const riskManagementPillars = [
  [
    "Counterparty & requirement review",
    "Confirm buyer and supplier details, written commercial quotations, order documentation and agreed payment terms before procurement begins.",
  ],
  [
    "Regulatory & quality assessment",
    "Review destination import rules, product quality tolerances, packaging suitability and shipment conditions prior to order confirmation.",
  ],
  [
    "Document consistency & escalation",
    "Cross-check invoices, packing lists and certificates against the contract, with clear communication and escalation channels agreed in advance.",
  ],
] as const;

export const valuePillars = [
  [
    "Indian agricultural sourcing",
    "Access to India's key agricultural producing regions and product-specific supply partners.",
  ],
  [
    "Diverse commodity portfolio",
    "Multiple agricultural categories coordinated through one commercial point of contact.",
  ],
  [
    "Buyer-specific procurement",
    "Commodities sourced around agreed grade, packaging, end-use and destination requirements.",
  ],
  [
    "Quality-focused coordination",
    "Structured product evaluation, packing checks and third-party inspection arrangements.",
  ],
  [
    "Transparent commercial communication",
    "Clear quotation scope, pricing validity, specifications and delivery terms confirmed in writing.",
  ],
  [
    "Structured export support",
    "Coordinated documentation, dispatch milestones and post-shipment handover follow-up.",
  ],
] as const;

export const aboutFaq = [
  [
    "Is Sheshaan Global a manufacturer or merchant exporter?",
    "We are a merchant exporter. We source agricultural products through producers and processors and coordinate the applicable export transaction.",
  ],
  ["Where is Sheshaan Global based?", "Our export desk operates from Pune, Maharashtra, India."],
  [
    "Which agricultural products do you supply?",
    "Browse rice, pulses, spices, fruits and vegetables, nuts, cereals, oilseeds and other commodities in the catalogue.",
  ],
  [
    "Which countries can you supply to?",
    "Feasibility depends on commodity and destination. Share your delivery point and import requirements for review.",
  ],
  [
    "How do you select suppliers?",
    "We consider origin, availability, grade, packaging capability and commercial suitability.",
  ],
  [
    "Can you meet buyer-specific product specifications?",
    "Share your grade, tolerances and intended use so we can review feasibility and agree an order specification.",
  ],
  [
    "Can you arrange third-party inspection?",
    "We can discuss an independent inspection based on the commodity, method and scope required.",
  ],
  [
    "Can you arrange laboratory testing?",
    "Independent tests can be discussed when required. Confirm the samples, methods and limits before procurement.",
  ],
  [
    "Do you provide samples?",
    "Samples are available for many catalogue products. Availability depends on the crop and destination, and the buyer covers applicable freight under the sample policy.",
  ],
  [
    "What is your minimum order quantity?",
    "Minimum quantities vary with the product, grade, pack and shipment. Include your target volume for confirmation.",
  ],
  [
    "Which Incoterms do you support?",
    "We can discuss FOB, CFR and CIF where applicable and specify the chosen term and named port in the offer.",
  ],
  [
    "What payment terms do you accept?",
    "Letters of credit at sight and telegraphic transfer are options for discussion and are confirmed per transaction.",
  ],
  [
    "Can you offer private-label packaging?",
    "Private-label requirements are reviewed against the product, destination, artwork and order size.",
  ],
  [
    "Which export documents can you provide?",
    "Agree the invoice, packing list, origin, transport and any testing or destination documents needed for the order.",
  ],
  [
    "Can buyers verify your company registrations?",
    "Use the public registration scans and the issuing authority links in the inspector. Additional copies can be requested.",
  ],
  [
    "How can buyers request a quotation?",
    "Share product, grade, quantity, packing and destination using the inquiry form or contact the export team.",
  ],
  [
    "How is shipment progress communicated?",
    "The export desk shares dispatch and shipment milestones and hands over documents as agreed.",
  ],
  [
    "Can you supply recurring bulk orders?",
    "Share your forecast, specifications and requested delivery schedule so the export team can review recurring supply.",
  ],
];
