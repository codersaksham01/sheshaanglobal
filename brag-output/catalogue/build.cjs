const fs = require("fs");
const path = require("path");
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "catalogue-data.json"), "utf8"));

// ---------------------------------------------------------------------------
// Category metadata (copy + ordering + HS chapter)
// ---------------------------------------------------------------------------
const CATS = [
  {
    slug: "fresh-vegetables",
    no: "01",
    name: "Fresh Vegetables",
    chapter: "Harmonized Chapter 07 · Edible Vegetables, Roots & Tubers",
    tag: "Cold-chain produce, harvested at peak and moved fast.",
    intro:
      "Farm-cluster sourcing across Maharashtra, Gujarat and Karnataka with pre-cooling, NPPO phytosanitary certification and 40ft High Cube reefer logistics via JNPT and Mundra. Onions, chillies and root vegetables are grade-sorted on the farm gate and dispatched within the season window to hold firmness and solids in transit.",
  },
  {
    slug: "fresh-fruits",
    no: "02",
    name: "Fresh Fruits",
    chapter: "Harmonized Chapter 08 · Edible Fruit & Nuts",
    tag: "CDB-registered coconut lines and GI mangoes, packed for the reefer.",
    intro:
      "Mature coconuts and table fruits harvested at 80%+ physiological maturity, packed in ventilated cartons and 25-nut mesh bags, and moved on controlled-atmosphere reefers or air freight from JNPT, Mundra and Chennai. Alphonso and Kesar mangoes are GI-protected.",
  },
  {
    slug: "spices-herbs",
    no: "03",
    name: "Spices & Herbs",
    chapter: "Harmonized Chapter 09 · Coffee, Tea, Mate & Spices",
    tag: "Whole, ground & blended — sortex-cleaned, steam-sterilized, ETO-free.",
    intro:
      "Machine-cleaned and sortex-graded from the Unjha, Sangli, Guntur and Idukki hubs, then steam-sterilized without ethylene oxide. ASTA-grade with EU-MRL residue testing per contract, from Malabar pepper and Idukki cardamom to Guntur S4 and Byadgi chillies, with tea and green coffee on the same desk.",
  },
  {
    slug: "grains-pulses",
    no: "04",
    name: "Grains & Pulses",
    chapter: "Chapters 07, 10, 12 & 17 · Cereals, Pulses, Oilseeds & Sugars",
    tag: "Sortex-cleaned cereals and 12–24 month aged basmati.",
    intro:
      "Sortex-cleaned rice, wheat and pulses in 20ft/40ft FCL with SGS pre-shipment inspection. Basmati lines aged 12–24 months; oilseeds, pulses, cane sugar, jaggery and guar gum on the same desk.",
  },
  {
    slug: "dry-fruits-nuts",
    no: "05",
    name: "Dry Fruits & Nuts",
    chapter: "Harmonized Chapter 08 · Edible Nuts & Fox Nuts",
    tag: "AFI-grade kernels and GI-registered Mithila makhana.",
    intro:
      "AFI-grade white cashew kernels (aflatoxin-tested to a 4 ppb ceiling) and GI-registered Bihar / Mithila 5+ suta phool makhana, both in nitrogen-flushed, moisture-barrier export packaging. ISO 22000 and HACCP documented processing with a 12–18 month sealed-pack shelf life.",
  },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function esc(s) {
  return (s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

// ---------------------------------------------------------------------------
// Product card
// ---------------------------------------------------------------------------
function specRow(label, value) {
  if (!value) return "";
  return `<div class="sr"><span class="sr-l">${esc(label)}</span><span class="sr-v">${esc(value)}</span></div>`;
}

function imgPath(p) {
  return "img/" + p.image.replace("/assets/products/", "");
}

function metaLine(p) {
  return `${p.hs ? "HS " + p.hs : ""}${p.origin ? " · " + p.origin : ""}`;
}

// Peak-month chips for a single commodity.
function peakChips(p) {
  const on = new Set(p.peak || []);
  const chips = MONTHS.map(m => `<span class="chip${on.has(m) ? " on" : ""}">${m[0]}</span>`).join("");
  return `<div class="card-peak"><span class="peak-label">Peak</span><div class="chips">${chips}</div></div>`;
}

// Compact vertical card: photo on top, two-column spec grid beneath.
function productCard(p, idx) {
  const specs = [
    specRow("Grade", p.grade),
    specRow("Moisture", p.moisture),
    specRow("Packaging", p.packaging),
    specRow("40ft load", p.load40),
  ].join("");
  return `
    <article class="pcard" data-idx="${idx}">
      <div class="pcard-img"><img src="${imgPath(p)}" alt="${esc(p.name)}"></div>
      <div class="pcard-body">
        <div class="pcard-top">
          <h3>${esc(p.name)}</h3>
          <span class="pcard-sku">${esc(p.sku || "")}</span>
        </div>
        <p class="pcard-meta">${esc(metaLine(p))}</p>
        <div class="ptable two">${specs}</div>
      </div>
    </article>`;
}

// Compact featured card for the intro sheet.
function featuredCard(p) {
  const specs = [
    specRow("Grade", p.grade),
    specRow("Moisture", p.moisture),
    specRow("Packaging", p.packaging),
    specRow("40ft load", p.load40),
  ].join("");
  return `
    <article class="pcard feat">
      <div class="pcard-img"><img src="${imgPath(p)}" alt="${esc(p.name)}"></div>
      <div class="pcard-body">
        <div class="pcard-top">
          <h3>${esc(p.name)}</h3>
          <span class="pcard-sku">${esc(p.sku || "")}</span>
        </div>
        <p class="pcard-meta">${esc(metaLine(p))}</p>
        <div class="ptable two">${specs}</div>
      </div>
    </article>`;
}

// One-line index row for the "on this range" list: name + HS code only.
function overviewRow(p) {
  return `<div class="ovr"><b>${esc(p.name)}</b><span>${p.hs ? "HS " + p.hs : ""}</span></div>`;
}

// ---------------------------------------------------------------------------
// Category section — deterministic print sheets.
// Sections with > 10 commodities: one intro sheet (featured + range index)
// plus 2 x 3 card sheets. Shorter sections: a single intro sheet.
// ---------------------------------------------------------------------------
const CARDS_PER_SHEET = 4; // 2 x 2 cards per continuation sheet

function sectionBand(cat, products) {
  return `
    <div class="section-band">
      <div class="band-col">
        <h5>Gateway &amp; Terms</h5>
        <p>JNPT · Mundra · Chennai · Cochin · Kolkata, plus BOM / DEL air cargo. Quoted FOB, CIF or CFR; 100% L/C at sight, CAD / DP, or TT 30% advance and 70% against B/L copy.</p>
      </div>
      <div class="band-col">
        <h5>Documentation</h5>
        <p>Phytosanitary, fumigation and COO with SGS, Bureau Veritas or Geo-Chem pre-shipment reports; EU-MRL and non-GMO lab evidence where the contract requires it.</p>
      </div>
    </div>`;
}

function categorySheet(cat, products) {
  const total = products.length;
  const band = sectionBand(cat, products);
  const head = `
    <div class="cat-head">
      <div class="cat-no">${cat.no}</div>
      <div class="cat-h">
        <p class="eyebrow">Section ${cat.no} · ${cat.name}</p>
        <h2>${cat.name}</h2>
        <p class="cat-chapter">${esc(cat.chapter)}</p>
        <p class="cat-tag">${esc(cat.tag)}</p>
        <p class="cat-intro">${esc(cat.intro)}</p>
      </div>
      <div class="cat-count"><span>${total}</span><em>commodities</em></div>
    </div>`;

  // Every section opens with an intro sheet: featured commodity + range
  // index. The remaining commodities follow on 2 x 2 card sheets.
  const featured = products[0];
  const rest = products.slice(1);
  const index = rest.map(overviewRow).join("");
  const intro =
    head +
    `<div class="intro-stack">
       <div class="intro-feat">${featuredCard(featured)}</div>
       ${rest.length ? `<div class="intro-index">
         <h4 class="idx-title">On this range</h4>
         <div class="idx-list">${index}</div>
       </div>` : ""}
     </div>` +
    band;

  const cards = [];
  for (let n = 0; n < rest.length; n += CARDS_PER_SHEET) {
    const batch = rest.slice(n, n + CARDS_PER_SHEET);
    const grid = batch.map((p, i) => productCard(p, n + i + 1)).join("");
    const partNo = Math.floor(n / CARDS_PER_SHEET) + 1;
    cards.push(`
      <div class="cont-head">
        <span class="cont-no">${cat.no}</span>
        <span class="cont-name">${esc(cat.name)}</span>
        <span class="cont-suffix">Part ${partNo} · ${total} commodities</span>
      </div>
      <div class="pgrid">${grid}</div>
      ${band}`);
  }

  return [intro, ...cards]
    .map((body, i) => `<section class="page cat sheet${i ? "-cont" : ""}" id="${cat.slug}${i ? "-c" + i : ""}">${body}</section>`)
    .join("\n");
}

// ---------------------------------------------------------------------------
// Assemble
// ---------------------------------------------------------------------------
const sections = CATS.map(c => categorySheet(c, data.byCategory[c.slug] || [])).join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Sheshaan Global — Commodity Catalogue 2026</title>
<link rel="stylesheet" href="catalog.css">
</head>
<body>

<!-- ============ COVER ============ -->
<div class="cover">
  <div class="cover-img"><img src="img/hero.webp" alt=""></div>
  <div class="cover-scrim"></div>
  <div class="cover-inner">
    <img class="cover-logo" src="logo.png" alt="Sheshaan Global">
    <div class="cover-rule"></div>
    <p class="cover-eyebrow">Commodity Catalogue · Est. 2022</p>
    <h1 class="cover-title">Agricultural<br>Commodities<br>From India</h1>
    <p class="cover-sub">An 112-commodity trading-house range, from farm clusters in ten Indian states to 16 export corridors.</p>
    <div class="cover-foot">
      <span>Trade Desk · Pune / Nashik</span>
      <span class="dot"></span>
      <span>sheshaanglobal.com</span>
    </div>
  </div>
</div>

<!-- ============ LETTER / ABOUT ============ -->
<div class="page">
  <header class="runhead">
    <span>Sheshaan Global · Catalogue 2026</span>
    <span>Why We Trade</span>
  </header>
  <div class="about">
    <div class="about-left">
      <p class="eyebrow gold">The House</p>
      <h2 class="h-serif">A merchant exporter built<br>on farm-cluster sourcing</h2>
      <p class="lead">Sheshaan Global is a Maharashtra-based desk for Indian agricultural exports. We coordinate sourcing, specification, documentation and freight for international buyers — not a marketplace, but a trading house that stands behind the grade it quotes.</p>
      <p class="body">Founded in 2022, the desk works from Pune and Nashik with field sourcing across the states named in this catalogue. Every line is quoted with a specification, a harvest window and a container load behind it, so a buyer knows precisely what arrives at the discharge port.</p>
      <div class="cred">
        <div class="cred-item"><b>4</b><span>published quality registrations<br>ISO 22000 · HACCP · FSSC 22000 · Non-GMO</span></div>
        <div class="cred-item"><b>112</b><span>commodities in the master<br>catalogue, 49 detailed here</span></div>
        <div class="cred-item"><b>16</b><span>export corridors served<br>Gulf · EU · UK · Americas · SEA · Africa · Oceania</span></div>
      </div>
    </div>
    <aside class="about-right">
      <div class="principle">
        <h3>What a Sheshaan quote carries</h3>
        <ul>
          <li>A specification, not a promise — grade, moisture and defect limits stated per line.</li>
          <li>Documentation: Phytosanitary, Fumigation, COO, plus SGS / Bureau Veritas / Geo-Chem reports on request.</li>
          <li>Logistics: FOB, CFR or CIF via licensed customs house agents at Indian gateway ports.</li>
          <li>Terms: 100% L/C at sight, CAD / DP, or TT with 30% advance and 70% against B/L copy.</li>
        </ul>
      </div>
      <div class="emblem"><img src="official-emblem.png" alt="Sheshaan Global emblem"></div>
    </aside>
  </div>
  <footer class="runfoot"><span>sheshaanglobal.com · +91-81499-09546</span><span>01</span></footer>
</div>

<!-- ============ SOURCING ============ -->
<div class="page">
  <header class="runhead">
    <span>Sheshaan Global · Catalogue 2026</span>
    <span>Sourcing &amp; Regions</span>
  </header>
  <div class="sourcing">
    <div class="src-text">
      <p class="eyebrow gold">Sourcing</p>
      <h2 class="h-serif">Ten states, two thousand farm clusters</h2>
      <p class="body">We buy at the farm gate from clusters in the producing states, not from a single terminal. That keeps the crop-year, the grade and the moisture honest, and it is how a line like 1121 basmati or Nashik 45–65 mm onion carries a real specification instead of a blended average.</p>
      <p class="body">Produce is pre-cooled where the crop demands it, packed to the contract, and cleared through NPPO / DPD channels at JNPT and Mundra before it meets the reefer.</p>
      <div class="state-grid">
        ${["Punjab","Haryana","Rajasthan","Uttar Pradesh","Maharashtra","Karnataka","Gujarat","Tamil Nadu","Kerala","Andhra Pradesh","Madhya Pradesh","Bihar"].map(s=>`<span>${s}</span>`).join("")}
      </div>
    </div>
    <div class="src-map">
      <img src="img/india-sourcing.webp" alt="Sourcing across Indian producing states" class="map-visual">
      <div class="map-cap">Producing states named in this catalogue. Origin clusters are quoted per commodity.</div>
    </div>
  </div>
  <footer class="runfoot"><span>sheshaanglobal.com</span><span>02</span></footer>
</div>

<!-- ============ SHIP / PROCESS ============ -->
<div class="page">
  <header class="runhead">
    <span>Sheshaan Global · Catalogue 2026</span>
    <span>How We Ship</span>
  </header>
  <div class="process">
    <p class="eyebrow gold">The Route</p>
    <h2 class="h-serif">From enquiry to discharge port</h2>
    <p class="body lead">Eight stages, one desk. The scope of inspection, testing and shipment evidence is agreed per order; carriers are tier-1 mainline lines — Maersk, MSC, CMA CGM, Hapag-Lloyd, ONE — booked through licensed CHAs at the gateway ports.</p>
    <ol class="steps">
      <li><b>01</b><div><h4>Enquiry &amp; Specification</h4><p>Commodity, grade, quantity and destination corridor are fixed; a spec sheet and season window are confirmed.</p></div></li>
      <li><b>02</b><div><h4>Sourcing</h4><p>Cluster sourcing at the farm gate against the agreed crop year and specification.</p></div></li>
      <li><b>03</b><div><h4>Documentation</h4><p>Phytosanitary, fumigation, COO and pre-shipment reports from SGS, Bureau Veritas or Geo-Chem.</p></div></li>
      <li><b>04</b><div><h4>Inland Logistics</h4><p>Pre-cooling, packing to contract and movement to the gateway port or air cargo facility.</p></div></li>
      <li><b>05</b><div><h4>Pre-Shipment Inspection</h4><p>Third-party inspection and, where required, EU-MRL / non-GMO lab reports before loading.</p></div></li>
      <li><b>06</b><div><h4>Customs &amp; Clearance</h4><p>Licensed CHA executes export customs; mainline booking and container loading.</p></div></li>
      <li><b>07</b><div><h4>Payment Terms</h4><p>100% L/C at sight, CAD / DP, or TT 30/70 against B/L copy, per the confirmed contract.</p></div></li>
    </ol>
    <div class="terms">
      <div class="term"><span>Incoterms</span><b>FOB · CIF · CFR</b></div>
      <div class="term"><span>Gateway Ports</span><b>JNPT · Mundra · Chennai · Cochin · Kolkata · BOM/DEL air</b></div>
      <div class="term"><span>Payment</span><b>L/C sight · CAD/DP · TT 30/70</b></div>
    </div>
  </div>
  <footer class="runfoot"><span>sheshaanglobal.com</span><span>03</span></footer>
</div>

<!-- ============ MARKETS ============ -->
<div class="page">
  <header class="runhead">
    <span>Sheshaan Global · Catalogue 2026</span>
    <span>Export Markets</span>
  </header>
  <div class="markets">
    <p class="eyebrow gold">Corridors</p>
    <h2 class="h-serif">Sixteen corridors, named ports</h2>
    <p class="body lead">We quote against destination corridors, not just the commodity. Each corridor below lists the discharge ports we work to; the transit matrix and reefer settings are confirmed against the lane at order.</p>
    <div class="mk-grid">
      ${[
        ["Gulf &amp; GCC","United Arab Emirates · Saudi Arabia · Qatar · Kuwait · Oman · Bahrain","Dubai &amp; Abu Dhabi · Jeddah &amp; Dammam · Doha · Dammam"],
        ["Europe &amp; UK","European Union · United Kingdom · Netherlands","Rotterdam · Hamburg · Antwerp · Felixstowe"],
        ["Americas","United States · Canada","New York · Los Angeles · Houston · Vancouver · Toronto"],
        ["South-East Asia","Singapore · Malaysia · Bangladesh","PSA Singapore · Port Klang · Chittagong"],
        ["Africa &amp; Oceania","South Africa · Australia","Durban · Cape Town · Sydney · Melbourne · Fremantle"],
      ].map(m=>`<div class="mk"><h3>${m[0]}</h3><p>${m[1]}</p><span class="mk-ports">${m[2]}</span></div>`).join("")}
    </div>
    <div class="src-map wide">
      <img src="img/world-land.webp" alt="Export destination corridors" class="map-visual small">
      <p class="map-cap">Standing lanes: the desk also ships to further markets on request; the corridor set above reflects the lanes in operation.</p>
    </div>
  </div>
  <footer class="runfoot"><span>sheshaanglobal.com</span><span>04</span></footer>
</div>

${sections}

<!-- ============ CERTIFICATIONS ============ -->
<div class="page">
  <header class="runhead">
    <span>Sheshaan Global · Catalogue 2026</span>
    <span>Quality &amp; Compliance</span>
  </header>
  <div class="certs">
    <p class="eyebrow gold">Assurance</p>
    <h2 class="h-serif">The documentation behind the grade</h2>
    <p class="body lead">Compliance is a deliverable, not a footnote. The desk holds published registrations and works to the inspection house a buyer names.</p>
    <div class="cert-grid">
      ${[
        ["ISO 22000","Food-safety management system, documented for processed lines."],
        ["HACCP","Hazard analysis and critical control points across handling and packing."],
        ["FSSC 22000","Third-party food safety certification scheme."],
        ["Non-GMO","Non-GMO declaration for applicable seed and processed lines."],
        ["SGS · Bureau Veritas · Geo-Chem","Pre-shipment inspection, phytosanitary, fumigation, COO and lab reports."],
        ["DGFT IEC · GST · CDB","Importer-Exporter Code, GST registration and Coconut Development Board lines."],
      ].map(c=>`<div class="cert"><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join("")}
    </div>
    <p class="certs-note">Published documents are available on request from the trade desk. Inspection scope and shipment evidence are agreed per order.</p>
  </div>
  <footer class="runfoot"><span>sheshaanglobal.com</span><span>${4 + CATS.length}</span></footer>
</div>

<!-- ============ CONTACT / BACK ============ -->
<div class="page contact">
  <div class="contact-inner">
    <p class="eyebrow gold">Start a Quotation</p>
    <h2 class="h-serif">Tell the desk the line,<br>the quantity and the port.</h2>
    <p class="body">The trade desk coordinates a single enquiry across specification, season, documentation and freight. Reply carries the specification, harvest window and a container load.</p>
    <div class="ct-grid">
      <div class="ct"><span>WhatsApp / Sales</span><b>+91-81499-09546</b></div>
      <div class="ct"><span>Email</span><b>info@sheshaanglobal.com</b></div>
      <div class="ct"><span>Trade Desk</span><b>Pune / Nashik, Maharashtra, India</b></div>
      <div class="ct"><span>Web</span><b>sheshaanglobal.com</b></div>
    </div>
    <div class="ct-social">
      <span>LinkedIn /company/sheshaan-global</span>
      <span>Instagram /sheshaanglobal</span>
      <span>Freshdi Verified B2B Supplier</span>
    </div>
  </div>
  <div class="contact-foot">
    <img src="logo.png" alt="Sheshaan Global">
    <p>Sheshaan Global · Sheshaan Exporting Goodness Worldwide · Founded 2022 · GST, DGFT IEC &amp; CDB registered</p>
  </div>
</div>

</body>
</html>`;

fs.writeFileSync(path.join(__dirname, "catalog.html"), html);
console.log("wrote catalog.html", html.length, "bytes;", (data.byCategory["fresh-vegetables"]||[]).length, "veg cards sample");
