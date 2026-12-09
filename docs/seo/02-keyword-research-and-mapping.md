# Master Keyword Research & Page Mapping — Sheshaan Global

> **Data Integrity Notice:** Live Google Search Console, Google Keyword Planner, Semrush, and Ahrefs exports are **not connected** in this environment. Search volumes, keyword difficulty scores, and current Google rankings are therefore marked **Unvalidated — Pending GSC / Keyword Planner**. No volume or ranking numbers have been fabricated.

---

## 1. Commercial Keyword Clusters & Target Page Mapping

| Cluster | Priority Commercial Keywords (Unvalidated Volume) | Search Intent | Primary Target URL | Status |
|---|---|---|---|---|
| **Corporate / Brand** | agricultural commodities exporter from India; Indian agricultural products exporter; bulk agricultural products supplier; Indian agricultural commodity merchant exporter | Commercial / B2B Supplier | `/` (Homepage) & `/about` (Due Diligence) | Active |
| **Rice** | rice exporter from India; Indian rice supplier; bulk basmati rice exporter; non-basmati rice exporter India; IR64 parboiled rice exporter; Sona Masoori rice exporter; 1121 basmati rice exporter | Commercial / Transactional | `/products/rice` & `/products/indian-basmati-rice` | Active |
| **Pulses & Legumes** | pulses exporter from India; kabuli chickpeas exporter India; chickpeas bulk supplier India; Indian lentils exporter; green mung beans exporter; urad dal exporter India; chana dal bulk supplier | Commercial / Transactional | `/products/pulses-legumes`, `/products/pulses-lentils-exporter`, `/products/chickpeas` | Active |
| **Spices** | Indian spices exporter; bulk spices supplier India; turmeric fingers exporter; cumin seeds exporter India; coriander seeds bulk supplier; green cardamom exporter India; black pepper exporter India; dry red chilli exporter India | Commercial / Transactional | `/products/whole-ground-spices`, `/products/spices-masalas-exporter`, individual `/products/*` | Active |
| **Fruits & Vegetables** | fresh vegetables exporter India; Indian red onion exporter; Nashik onion supplier; fresh grapes exporter India; pomegranate exporter India; green chilli exporter; fresh garlic exporter India | Commercial / Transactional | `/products/fruits-vegetables`, `/products/fresh-onions-exporter-india`, `/products/green-chillies-exporter` | Active |
| **Nuts & Dry Fruits** | cashew nuts exporter India; cashew kernels bulk supplier; W320 cashew exporter India; W240 cashew supplier; Indian peanut exporter; groundnut bulk supplier India; raisins exporter India | Commercial / Transactional | `/products/dry-fruits-nuts` & `/products/dry-fruits-nuts/*` | Active |
| **Grains & Cereals** | yellow maize exporter India; milling wheat exporter India; sorghum jowar exporter; pearl millet bajra exporter India | Commercial / Transactional | `/products/grains-cereals` & `/products/grains-pulses/*` | Active |
| **Oilseeds** | sesame seeds exporter India; hulled sesame seeds supplier; natural sesame seeds exporter; black sesame seeds supplier; non-GMO soybean exporter India; mustard seeds exporter India | Commercial / Transactional | `/products/oilseeds` & `/products/*` | Active |
| **Specialty / Other** | mature coconut exporter India; Kolhapur jaggery exporter; ICUMSA 45 sugar exporter India; guar gum powder exporter | Commercial / Transactional | `/products/other-agricultural-commodities`, `/products/coconut-exporter-india` | Active |
| **Compliance & Quality** | Indian agricultural export compliance; APEDA IEC agricultural exporter; pre-shipment quality inspection India | Informational / Due Diligence | `/trade-compliance`, `/quality`, `/export-process`, `/packaging` | Active |
| **Trade Intelligence** | Indian agricultural harvest calendar; crop seasonality India export; container loadability agricultural commodities | Informational / Procurement Planning | `/trade-intelligence` | Active |

---

## 2. Target Country Opportunity Matrix (Prospective Markets)

> **Compliance Note:** Regions listed below represent **prospective / target international markets** supported by regional buyer guides. They are not represented as countries with completed historical shipments unless verified by company records.

| Region | Priority Target Markets | Relevant Commodity Demand | Primary Landing Pages |
|---|---|---|---|
| **Middle East** | UAE, Saudi Arabia, Oman, Qatar, Kuwait, Bahrain | Basmati rice, fresh onions, green chillies, coconuts, spices, pulses | `/markets/middle-east`, `/markets/export-to-uae`, `/markets/export-to-saudi-arabia` |
| **Africa** | Kenya, Tanzania, South Africa, Nigeria, Ghana, Senegal | Non-Basmati rice, pulses, milling grains, refined sugar | `/markets/africa`, `/exports/refined-sugar-exporter-india-to-africa-durban` |
| **Europe** | United Kingdom, Netherlands, Germany, Belgium, France | MRL-compliant spices, Basmati rice, grapes, pomegranates, sesame | `/markets/export-to-uk-europe`, `/exports/turmeric-finger-exporter-india-to-europe-rotterdam` |
| **South & Southeast Asia** | Malaysia, Singapore, Vietnam, Philippines, Indonesia, Bangladesh, Sri Lanka | Onions, chillies, rice, maize, spices, groundnuts | `/markets/export-to-southeast-asia`, `/export-to/bangladesh` |
| **Americas** | United States, Canada | Steam-sterilized spices, cumin, cashew kernels, Basmati rice, makhana | `/exports/spices-exporter-to-usa-new-york`, `/exports/cashew-kernels-exporter-india-to-usa-new-york` |

---

## 3. Cannibalization Guardrails
- Keep **one primary commercial URL** per search intent.
- Legacy category slugs (`fresh-vegetables`, `fresh-fruits`, `spices-herbs`, `grains-pulses`) share `CategoryPage` but should not be promoted over the 8 primary portfolio category URLs.
- Duplicate `/products/$slug/export-to/$region` routes canonicalize to `/products/$category/$slug/export-to/$region` when `empirical` data exists.
