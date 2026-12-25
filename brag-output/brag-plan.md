# Brag plan — Sheshaan Global

## What it is (one sentence)
Sheshaan Global is an Indian agricultural-commodities exporter: they source rice, spices, pulses,
nuts, oilseeds and fresh produce from Indian farm regions and ship bulk quantities to importers
in the Middle East, Africa, Southeast Asia and UK/Europe.

- **For whom:** international importers, food distributors, supermarket chains, commodity traders.
- **What it does:** one contact replaces dozens of supplier-chasing phone calls — request a
  commercial quotation and get sourced, graded, documented goods on the water.
- **What sets it apart:** 107-entry catalogue across 8 commodity categories, spec-based quality
  checks, GST/IEC/CDB export compliance, four target-market regions with region-specific guidance.
- **Most impressive claim:** "Exporting Indian agricultural commodities to global markets."
- **Visual hook:** the site's ivory-and-deep-green editorial identity, Libre Baskerville serif,
  a real commodity photo grid, and the global-markets map with routes to target markets.
- **What to show:** the actual homepage hero (copy + CTA), the real 8-category commodity grid
  with its own photos, the 7-step export process, and the global markets map.
- **Tone:** `polished` — serious, elegant, restrained. This is a B2B trade house, not a joke.
- **One-line share caption:** "Sheshaan Global moves Indian rice, spices and pulses to global
  markets — and this whole site was just bragged."

## Data handling
Nothing in the plan carries personal data. The video shows only public copy, category names,
market names and step labels from the site. No database rows, no customer names.

## Reuse strategy
The video reuses the project's own design system: real `corporate.css` variables (ivory `#f7f5ef`,
deep green `#173b28`, gold `#806023`), the real woff2 fonts (Libre Baskerville, Inter), the real
logo, the real commodity photos, and the real global-markets SVG map. Markup mirrors the
components' class lists; every frame is a pure function of `t`, captured headless with Playwright.

## Creative angle
An editorial "trade house" launch film. Slow, confident motion — Ken Burns on photos, staggered
type reveals, map route draws. The absurdity (an agricultural exporter getting a slick launch
video) earns itself without trying to be funny: the punchline lets it.

## Hook (first 2 seconds)
Beat 1 is the real hero photo filling the frame under the deep-green wordmark. The h1
"Exporting Indian / Agricultural Commodities / to Global Markets" types in line by line in
Libre Baskerville while the eyebrow "INDIAN AGRICULTURAL COMMODITIES EXPORTER" settles in.
A B2B importer's scroll-stop trigger: big serif type on real product photography.

## Storyboard (landscape 1920×1080 @ 30fps, 21s = 630 frames)
Tempo: 100 BPM (beat = 18 frames at 30fps; 8th = 9 frames), key D. Every scene cut,
event start and SFX lands on the 9-frame grid. Scene cuts: 0 / 72 / 216 / 360 / 504 / 630
frames (= 0 / 2.4 / 7.2 / 12.0 / 16.8 / 21.0 s).

### Beat 1 — Hero (0.0–2.4 s, 72 frames)
- Real hero photo (rice/pulses/spices/onions at harvest) at full bleed, slow Ken Burns in.
- Real logo top-left (as in the site header), wordmark "SHESHAAN GLOBAL".
- Eyebrow + h1 lines stagger in: "Exporting Indian" / "Agricultural Commodities" /
  *to Global Markets* (last line in gold `#947324`, italic serif — from the site's CSS).
- Both real buttons appear: [Explore Products] [Request a Quote].
- Audio: 4s pad swell; soft "whoosh" as the title lines land (frames ~30, ~45, ~60); low
  sub-pulse on frame 0.

### Beat 2 — The commodity grid (2.4–7.2 s, 144 frames)
- Cut on the beat. Ivory section. Label "OUR PRODUCTS / A catalogue of 107 commodities" settles
  in; the 8 real category cards (rice, pulses & legumes, whole & ground spices, fruits &
  vegetables, nuts & dry fruits, grains & cereals, oilseeds, other) cascade in 2s2s with their
  real photos, 100 ms stagger. Card titles from the site copy.
- Audio: cut thump + tick cascade on each card (same key, quiet, under the 96 BPM grid, one
  tick every 2 frames across the cascade); music adds a 4th-note pulse.

### Beat 3 — The seven-step process (7.2–12.0 s, 144 frames)
- Deep-green section (the site's dark band style). Label "EXPORT PROCESS". The 7 real steps from
  `ExportProcess.tsx` (Submit Requirements → Specification Confirmation → Commercial Quotation →
  Order Confirmation → Procurement & Inspection → Documentation & Dispatch → Shipment Updates)
  reveal top-to-bottom, one every ~0.7 s, gold numerals, each sliding in from the left and
  settling. "1 of 7 … 7 of 7" counter ticks up with each step.
- Audio: one soft wood tick per step, on the step's settle frame; bass pulse every beat.

### Beat 4 — Global markets (12.0–16.8 s, 144 frames)
- Ivory section with the real `global-markets-map.svg`. Label "GLOBAL MARKETS". Four route lines
  draw across the map to Middle East, Africa, Southeast Asia, Europe, each ending with a pulse
  dot; region labels tick in at the route tips.
- Audio: each route draws with a rising pin sound (same key); pad lifts a third for the last 2s
  of the film.

### Beat 5 — Punchline + outro (16.8–21.0 s, 126 frames; poster ≈ frame 627, hard stop at 630)
- Deep green. Logo + wordmark settle center-left. The one-liner types in in serif:
  "From the field to the world's markets." Below it, the real domain `www.sheshaanglobal.com`
  and the two buttons again. Final frame holds a beat (the poster frame).
- Audio: pad resolves to root on the last beat; everything else gone — clean landing.

Readability check: every readable line holds ≥ 0.8 s settled (short labels) or ~0.3 s/word
(sen­ten­ces); the 7-step list is texture + slow reveal so no line is forced off-screen to make
pace. Transitions: hard 1-frame cuts on the beat grid between beats (no crossfades between busy
layouts — each beat is full-screen so a cut never double-exposes).

## Music
Generated locally as a single 100 BPM D-major-leaning ambient-corporate bed (beat = 18 frames):
2.4s pad swell into a steady pulse with a sparse 4th/5th arpeggio, a lift into the last 4.2s,
resolved root on the final beat (frame 630). SFX (whoosh, ticks, pins, cut thumps) synthesized
in the same key/temperament, mixed softly under the music on the same 9-frame grid counted from
frame 0. No external track — nothing to license.
