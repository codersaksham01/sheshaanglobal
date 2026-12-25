/* Sheshaan Global brag — music + SFX in one piece, all on the 9-frame (0.3s) grid.
   100 BPM, key D. Writes stereo 44.1kHz 16-bit WAV. */
const fs = require('fs');
const path = require('path');

const SR = 44100;
const DURATION = 21.0;
const N = Math.floor(SR * DURATION);
const L = new Float64Array(N);
const R = new Float64Array(N);

// one-pole lowpass helper (returns a filter function)
function lp(fc) {
  const a = 1 - Math.exp(-2 * Math.PI * fc / SR);
  let y = 0;
  return x => (y += a * (x - y));
}
const lpPad = lp(1600);
const lpNoise = lp(2400);

function add(buf, start, fn, gain = 1) {
  const s0 = Math.floor(start * SR);
  for (let i = 0; i < fn.length; i++) {
    const j = s0 + i;
    if (j < 0 || j >= N) continue;
    L[j] += fn[i] * gain;
    R[j] += fn[i] * gain;
  }
}
function addStereo(bufL, start, fn, gain) {
  const s0 = Math.floor(start * SR);
  for (let i = 0; i < fn.length; i++) {
    const j = s0 + i;
    if (j < 0 || j >= N) continue;
    L[j] += fn[i] * gain;
  }
}
function addR(start, fn, gain = 1) {
  const s0 = Math.floor(start * SR);
  for (let i = 0; i < fn.length; i++) {
    const j = s0 + i;
    if (j < 0 || j >= N) continue;
    R[j] += fn[i] * gain;
  }
}

// freq -> Hz
const F = n => 440 * Math.pow(2, (n - 69) / 12); // MIDI to Hz
const D2 = F(38), A2 = F(45), G2 = F(43);
const D4 = F(62), F4 = F(65), A4 = F(69), D5 = F(74), G4 = F(67), E4 = F(64);
const D6 = F(86), A6 = F(95);

// ---------- 1. pad (Dmaj9 family), lowpassed, slow swells ----------
function padChord(freqs, t0, dur, gain, attack, release) {
  const n = Math.floor(dur * SR);
  const out = new Float64Array(n);
  const filt = lpPad;
  for (const f of freqs) {
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const env =
        (i / (attack * SR) < 1 ? i / (attack * SR) : 1) *
        (i > (1 - release / dur) * n ? ((1 - release / dur) * n - i) / (release * SR) : 1) *
        0.5;
      phase += (2 * Math.PI * f) / SR;
      out[i] += filt(Math.sin(phase) * 0.5 + Math.sin(phase * 0.5) * 0.08) * env * gain;
    }
  }
  // stereo: slight detune per side handled by re-summing with pan
  addStereo(0, t0, out, 0.55);
  addR(t0, out, 0.45);
}
// opening swell
padChord([D2, D4, F4, A4, G4, A2], 0, 4.2, 0.05, 2.2, 1.2);
// sustained body
padChord([D2, G2, D4, F4, A4, G4], 3.6, 12.8, 0.042, 1.4, 1.0);
// pre-outro lift (+9th brighter)
padChord([D4, F4, G4, A4, E4, A2], 15.6, 4.8, 0.05, 1.2, 0.8);
// resolve on the last beat
padChord([D2, D4, F4, A4], 19.8, 1.6, 0.055, 0.4, 0.8);
// shimmer tail
padChord([D6, F(81), A4, D5], 20.2, 0.9, 0.012, 0.1, 0.7);

// ---------- 2. pulse: round thumps on every beat from 2.4s ----------
function thump(t0, freq, gain, dur = 0.28) {
  const n = Math.floor(dur * SR);
  const out = new Float64Array(n);
  let phase = 0, phase2 = 0;
  for (let i = 0; i < n; i++) {
    const env = Math.exp(-i / (0.09 * SR));
    const sweep = freq * (1.6 - 0.6 * Math.min(1, i / (0.05 * SR)));
    phase += (2 * Math.PI * sweep) / SR;
    out[i] = Math.sin(phase) * env * gain;
    // soft click transient
    if (i < 0.004 * SR) out[i] += (Math.random() * 2 - 1) * 0.15 * gain * (1 - i / (0.004 * SR));
  }
  add(0, t0, out);
}
for (let b = 4; b < 34; b++) {
  const t = b * 0.6; // beats 4..33 => 2.4s..20.4s? cap at 19.8
  if (t > 19.8) break;
  const root = b % 4 === 2 ? G2 : b % 4 === 1 ? A2 : D2;
  thump(t, root, b % 2 === 0 ? 0.5 : 0.34);
}

// ---------- 3. arpeggio: quiet 8th-note plucks, key D ----------
function pluck(t0, freq, gain = 0.09, dur = 0.5) {
  const n = Math.floor(dur * SR);
  const out = new Float64Array(n);
  let p = 0;
  for (let i = 0; i < n; i++) {
    p += (2 * Math.PI * freq) / SR;
    out[i] = (Math.sin(p) + 0.35 * Math.sin(p * 2)) * Math.exp(-i / (0.16 * SR)) * gain;
  }
  add(0, t0, out, 0.8);
}
// 8th notes from beat 4 to beat 33
const arpNotes = [D4, F4, A4, D5, A4, G4, E4, A4];
for (let b8 = 8; b8 < 66; b8++) {
  const t = b8 * 0.3;
  if (t > 19.5) break;
  const note = arpNotes[b8 % 8];
  const lift = t > 15.6 ? 1.25 : 1.0;
  pluck(t, note, 0.055 * lift, 0.45);
}
// resolve pluck
pluck(20.4, D5, 0.07);

// ---------- 4. SFX (all 9-frame = 0.3s grid positions from plan) ----------
// whooshes: hero lines 12/24/36/48 frames + brand 0
function whoosh(t0, gain = 0.05, sw = 0.14) {
  const n = Math.floor(sw * SR);
  const out = new Float64Array(n);
  let white = 0;
  for (let i = 0; i < n; i++) {
    const env = Math.sin(Math.PI * (i / n)) ** 2;
    white = 0.92 * white + 0.08 * (Math.random() * 2 - 1);
    out[i] = lpNoise(white) * env * gain;
  }
  add(0, t0, out);
}
[[0.0, 0.05], [0.4, 0.035], [0.8, 0.035], [1.2, 0.035], [1.8, 0.03]].forEach(([t, g]) => whoosh(t, g));

// cut thumps at scene changes: 2.4 / 7.2 / 12.0 / 16.8
[[2.4, 0.55], [7.2, 0.5], [12.0, 0.5], [16.8, 0.55]].forEach(([t, g]) => thump(t, D2, g, 0.24));

// card cascade ticks: 2.7 + 0.2k (k=0..7)
function tick(t0, freq, gain = 0.05, dur = 0.05) {
  const n = Math.floor(dur * SR);
  const out = new Float64Array(n);
  let p = 0;
  for (let i = 0; i < n; i++) {
    p += (2 * Math.PI * freq) / SR;
    out[i] = Math.sin(p) * Math.exp(-i / (0.012 * SR)) * gain;
  }
  add(0, t0, out);
}
for (let k = 0; k < 8; k++) tick(2.7 + 0.2 * k, 2600 + 120 * (k % 4), 0.035);

// process step ticks: 7.8 + 0.2i (i=0..6), lower wood
for (let k = 0; k < 7; k++) tick(7.8 + 0.2 * k, 1500 - 60 * k, 0.045, 0.06);

// route pins: start 12.8 + 0.6k, pluck on each; label plinks +0.63
for (let k = 0; k < 4; k++) {
  const t = 12.8 + 0.6 * k;
  pluck(t, [A4, D5, F4, G4][k], 0.06);
  pluck(t + 0.63, [D5, F4, A4, G4][k], 0.05);
}

// outro logo swell: soft low whoosh + D3 pluck
whoosh(17.0, 0.04, 0.2);
pluck(17.0, F(50), 0.05);

// ---------- mix / soft-clip / normalize / write WAV ----------
let peak = 0;
for (let i = 0; i < N; i++) {
  // gentle master fade in/out
  const fi = Math.min(1, i / (0.02 * SR));
  const fo = Math.min(1, (N - i) / (0.05 * SR));
  L[i] = Math.tanh(L[i] * 1.6) * fi * fo * 0.5;
  R[i] = Math.tanh(R[i] * 1.6) * fi * fo * 0.5;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = 0.89 / peak;
const buf = Buffer.alloc(44 + N * 4);
const w = (o, v) => buf.writeUInt32LE(v, o);
w(4, 0x46464657); w(8, 36 + N * 4); w(12, 0x45564f46);
w(16, 16); w(20, 2); w(24, SR); w(28, SR * 4); w(32, 4); w(36, 16); w(40, 16); w(44, 0x64617461);
let off = 44;
for (let i = 0; i < N; i++) {
  const l = Math.max(-32768, Math.min(32767, Math.round(L[i] * norm * 32767)));
  const r = Math.max(-32768, Math.min(32767, Math.round(R[i] * norm * 32767)));
  buf.writeInt16LE(l, off); off += 2;
  buf.writeInt16LE(r, off); off += 2;
}
fs.writeFileSync(path.join(__dirname, 'audio.wav'), buf);
console.log('audio.wav written, peak', peak.toFixed(3));
